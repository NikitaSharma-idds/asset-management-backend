const express = require("express");
const router = express.Router();

const controller = require("./metrics.controller");
const auth = require("../../middleware/auth.middleware");

router.get("/", auth, controller.getMetrics);

module.exports = router;