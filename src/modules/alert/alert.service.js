const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const getAlerts = async () => {
  return prisma.alert.findMany({
    include: {
      asset: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const getActiveAlerts = async () => {
  return prisma.alert.findMany({
    where: {
      resolved: false,
    },
    include: {
      asset: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

const resolveAlert = async (id) => {
  return prisma.alert.update({
    where: {
      id,
    },
    data: {
      resolved: true,
    },
  });
};

module.exports = {
  getAlerts,
  getActiveAlerts,
  resolveAlert,
};