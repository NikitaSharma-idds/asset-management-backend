const axios = require("axios");
const { Client } = require("pg");
const ping = require("ping");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const buildHealthTransition = (asset, result) => {
  if (result.status === "UP") {
    return {
      assetUpdate: {
        failureCount: 0,
        status: "ACTIVE",
      },
      shouldCreateAlert: false,
      shouldResolveAlerts: true,
    };
  }

  const nextFailureCount = (asset.failureCount ?? 0) + 1;
  const shouldDeactivate = nextFailureCount >= 3;

  return {
    assetUpdate: {
      failureCount: nextFailureCount,
      status: shouldDeactivate ? "INACTIVE" : "ACTIVE",
    },
    shouldCreateAlert: shouldDeactivate,
    shouldResolveAlerts: false,
  };
};

const checkHealth = async (asset) => {
  let result;

  switch (asset.assetType) {
    case "APPLICATION_SERVER":
    case "API_SERVICE":
      result = await checkHttpHealth(asset);
      break;

    case "DATABASE_SERVER":
      result = await checkDatabaseHealth(asset);
      break;

    case "NETWORK_DEVICE":
    case "CLIENT_MACHINE":
      result = await checkPingHealth(asset);
      break;

    default:
      result = {
        status: "UNKNOWN",
        message: "Unsupported asset type",
      };
  }

  const transition = buildHealthTransition(asset, result);

  // ================= SUCCESS =================

  if (result.status === "UP") {
    await prisma.asset.update({
      where: { id: asset.id },
      data: transition.assetUpdate,
    });

    if (transition.shouldResolveAlerts) {
      await prisma.alert.updateMany({
        where: {
          assetId: asset.id,
          resolved: false,
        },
        data: {
          resolved: true,
        },
      });
    }

    return result;
  }

  // ================= FAILURE =================

  await prisma.asset.update({
    where: {
      id: asset.id,
    },
    data: transition.assetUpdate,
  });

  if (transition.shouldCreateAlert) {
    const existingAlert = await prisma.alert.findFirst({
      where: {
        assetId: asset.id,
        resolved: false,
      },
    });

    if (!existingAlert) {
      await prisma.alert.create({
        data: {
          assetId: asset.id,
          severity: "CRITICAL",
          message: `${asset.name} is DOWN for 3 consecutive health checks`,
        },
      });

      console.log("🚨 Alert Created");
    }
  }

  return result;
};

// ================= HTTP =================

const checkHttpHealth = async (asset) => {
  try {
    const url = `${asset.protocol.toLowerCase()}://${asset.host}:${asset.port}`;

    console.log("Checking HTTP:", url);

    const response = await axios.get(url, {
      timeout: 5000,
    });

    return {
      status:
        response.status >= 200 && response.status < 300 ? "UP" : "DOWN",
      message: `HTTP ${response.status}`,
    };
  } catch (error) {
    return {
      status: "DOWN",
      message: error.message,
    };
  }
};

// ================= DATABASE =================

const checkDatabaseHealth = async (asset) => {
  const client = new Client({
    host: asset.host,
    port: asset.port,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    await client.connect();
    await client.end();

    return {
      status: "UP",
      message: "Database is reachable",
    };
  } catch (error) {
    return {
      status: "DOWN",
      message: error.message,
    };
  }
};

// ================= PING =================

const checkPingHealth = async (asset) => {
  try {
    const result = await ping.promise.probe(asset.host);

    return {
      status: result.alive ? "UP" : "DOWN",
      message: result.alive
        ? "Host is reachable"
        : "Host is unreachable",
    };
  } catch (error) {
    return {
      status: "DOWN",
      message: error.message,
    };
  }
};

module.exports = {
  checkHealth,
  buildHealthTransition,
};