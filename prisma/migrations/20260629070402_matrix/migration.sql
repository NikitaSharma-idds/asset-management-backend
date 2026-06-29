-- CreateTable
CREATE TABLE "Metric" (
    "id" TEXT NOT NULL,
    "assetId" TEXT NOT NULL,
    "battery" DOUBLE PRECISION,
    "temperature" DOUBLE PRECISION,
    "waterLevel" DOUBLE PRECISION,
    "flowRate" DOUBLE PRECISION,
    "pressure" DOUBLE PRECISION,
    "healthScore" INTEGER,
    "health" TEXT,
    "status" TEXT,
    "lastUpdated" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Metric_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Metric_assetId_lastUpdated_idx" ON "Metric"("assetId", "lastUpdated");

-- AddForeignKey
ALTER TABLE "Metric" ADD CONSTRAINT "Metric_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "Asset"("id") ON DELETE CASCADE ON UPDATE CASCADE;
