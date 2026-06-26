const prisma = require("../../prisma/client");

exports.create = async (data) => {
  return await prisma.asset.create({
    data,
  });
};

exports.findAll = async () => {
  return await prisma.asset.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

exports.findById = async (id) => {
  const asset = await prisma.asset.findUnique({
    where: {
      id,
    },
  });

  if (!asset) {
    throw new Error("Asset not found");
  }

  return asset;
};

exports.update = async (id, data) => {
  return await prisma.asset.update({
    where: {
      id,
    },
    data,
  });
};

exports.remove = async (id) => {
  return await prisma.asset.delete({
    where: {
      id,
    },
  });
};