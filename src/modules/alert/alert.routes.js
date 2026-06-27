const express = require("express");
const router = express.Router();

const controller = require("./alert.controller");
const auth = require("../../middleware/auth.middleware");

router.get("/", auth, controller.getAlerts);

router.get("/active", auth, controller.getActiveAlerts);

router.put("/:id/resolve", auth, controller.resolveAlert);

module.exports = router;