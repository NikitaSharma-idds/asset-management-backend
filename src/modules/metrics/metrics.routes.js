const express = require("express");
const router = express.Router();

const metricsController = require("./metrics.controller");
const authMiddleware = require("../../middleware/auth.middleware");

router.get("/", authMiddleware, metricsController.getMetrics);

module.exports = router;