const express = require("express");
const router = express.Router();

const authMiddleware = require("../../middleware/auth.middleware");
const assetController = require("./asset.controller");

router.post("/", authMiddleware, assetController.createAsset);

router.get("/", authMiddleware, assetController.getAssets);

router.get("/:id", authMiddleware, assetController.getAssetById);

router.put("/:id", authMiddleware, assetController.updateAsset);

router.delete("/:id", authMiddleware, assetController.deleteAsset);

module.exports = router;