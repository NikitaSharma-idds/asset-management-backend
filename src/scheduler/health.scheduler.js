const cron = require("node-cron");
const { PrismaClient } = require("@prisma/client");
const { checkHealth } = require("../modules/health-check/health.service");

const prisma = new PrismaClient();

cron.schedule("* * * * *", async () => {
  console.log("Running Health Check...");

  const assets = await prisma.asset.findMany({
    where: {
      status: {
        in: ["ACTIVE", "INACTIVE"],
      },
    },
  });

  for (const asset of assets) {
    await checkHealth(asset);
  }

  console.log("Health Check Completed");
});