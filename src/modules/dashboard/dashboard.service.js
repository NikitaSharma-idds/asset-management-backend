const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const getSummary = async () => {
  // Asset Counts
  const totalAssets = await prisma.asset.count();

  const activeAssets = await prisma.asset.count({
    where: {
      status: "ACTIVE",
    },
  });

  const inactiveAssets = await prisma.asset.count({
    where: {
      status: "INACTIVE",
    },
  });

  const maintenanceAssets = await prisma.asset.count({
    where: {
      status: "MAINTENANCE",
    },
  });

  // Alert Counts
  const openAlerts = await prisma.alert.count({
    where: {
      resolved: false,
    },
  });

  const resolvedAlerts = await prisma.alert.count({
    where: {
      resolved: true,
    },
  });

  // Recent Assets
  const recentAssets = await prisma.asset.findMany({
    take: 5,
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      name: true,
      assetType: true,
      status: true,
      owner: true,
      createdAt: true,
    },
  });

  // Recent Alerts
  const recentAlerts = await prisma.alert.findMany({
    take: 5,
    orderBy: {
      createdAt: "desc",
    },
    include: {
      asset: {
        select: {
          id: true,
          name: true,
          assetType: true,
        },
      },
    },
  });

  return {
    totalAssets,
    activeAssets,
    inactiveAssets,
    maintenanceAssets,
    openAlerts,
    resolvedAlerts,
    recentAssets,
    recentAlerts,
  };
};

module.exports = {
  getSummary,
};