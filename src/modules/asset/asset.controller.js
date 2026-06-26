const assetService = require("./asset.service");

exports.createAsset = async (req, res) => {
  try {
    const asset = await assetService.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Asset created successfully",
      data: asset,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAssets = async (req, res) => {
  try {
    const assets = await assetService.findAll();

    return res.status(200).json({
      success: true,
      data: assets,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAssetById = async (req, res) => {
  try {
    const asset = await assetService.findById(req.params.id);

    return res.status(200).json({
      success: true,
      data: asset,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateAsset = async (req, res) => {
  try {
    const asset = await assetService.update(req.params.id, req.body);

    return res.status(200).json({
      success: true,
      message: "Asset updated successfully",
      data: asset,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteAsset = async (req, res) => {
  try {
    await assetService.remove(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Asset deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};