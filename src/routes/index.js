const express = require("express");
const router = express.Router();

const authRoutes = require("../modules/auth/auth.routes");
const assetRoutes = require("../modules/asset/asset.routes");
const healthRoutes = require("../modules/health-check/health.routes");

router.use("/auth", authRoutes);
// ----------------------------------
router.use("/assets", assetRoutes);
 //-------------------------------
router.use("/health-check", healthRoutes);

module.exports = router;