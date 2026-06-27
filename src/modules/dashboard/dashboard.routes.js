const express = require("express");
const router = express.Router();

const controller = require("./dashboard.controller");
const auth = require("../../middleware/auth.middleware");

router.get("/summary", auth, controller.getSummary);

module.exports = router;