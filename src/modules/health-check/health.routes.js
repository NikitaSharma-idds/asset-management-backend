const express = require("express");
const router = express.Router();

const authMiddleware = require("../../middleware/auth.middleware");
const healthController = require("./health.controller");

router.post("/:id", authMiddleware, healthController.check);

module.exports = router;