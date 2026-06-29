const prisma = require("../../prisma/client");
const ping = require("ping");
const dns = require("dns").promises;

const getMetrics = async () => {
  try {
    const assets = await prisma.asset.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    const results = await Promise.all(
      assets.map(async (asset) => {
        // Change according to your schema
        const host = asset.ipAddress || asset.host;

        if (!host) {
          return {
            assetId: asset.id,
            assetName: asset.name,
            metrics: {
              status: "UNKNOWN",
              error: "Host/IP not configured",
              checkedAt: new Date().toISOString(),
            },
          };
        }

        try {
          const pingResult = await ping.promise.probe(host, {
            timeout: 2,
          });

          let hostname = null;

          if (pingResult.alive && pingResult.numeric_host) {
            try {
              const reverse = await dns.reverse(pingResult.numeric_host);
              hostname = reverse[0] || null;
            } catch (_) {
              hostname = null;
            }
          }

          return {
            assetId: asset.id,
            assetName: asset.name,

            metrics: {
              status: pingResult.alive ? "ONLINE" : "OFFLINE",

              host,

              ip: pingResult.numeric_host || null,

              hostname,

              alive: pingResult.alive,

              responseTime: pingResult.time
                ? `${pingResult.time} ms`
                : null,

              packetLoss: pingResult.packetLoss
                ? `${pingResult.packetLoss}%`
                : "100%",

              minPing: pingResult.min
                ? `${pingResult.min} ms`
                : null,

              maxPing: pingResult.max
                ? `${pingResult.max} ms`
                : null,

              avgPing: pingResult.avg
                ? `${pingResult.avg} ms`
                : null,

              checkedAt: new Date().toISOString(),
            },
          };
        } catch (err) {
          return {
            assetId: asset.id,
            assetName: asset.name,

            metrics: {
              status: "OFFLINE",
              host,
              error: err.message,
              checkedAt: new Date().toISOString(),
            },
          };
        }
      })
    );

    return results;
  } catch (error) {
    throw new Error(`Failed to fetch metrics: ${error.message}`);
  }
};

module.exports = {
  getMetrics,
};