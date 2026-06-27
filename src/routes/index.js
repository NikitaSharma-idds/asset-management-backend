const express = require("express");
const router = express.Router();

const authRoutes = require("../modules/auth/auth.routes");
const assetRoutes = require("../modules/asset/asset.routes");
const healthRoutes = require("../modules/health-check/health.routes");
const metrics = require("../modules/metrics/metrics.routes");
const alertRoutes = require("../modules/alert/alert.routes");
const dashboardRoutes = require("../modules/dashboard/dashboard.routes");


router.use("/auth", authRoutes);
// ----------------------------------
router.use("/assets", assetRoutes);
 //-------------------------------
router.use("/health-check", healthRoutes);
//------------------
router.use("/metrics", metrics);

router.use("/alerts", alertRoutes);

router.use("/dashboard", dashboardRoutes);

module.exports = router;