const prisma = require("../../prisma/client");
const { checkHealth } = require("./health.service");

exports.check = async (req, res) => {
  try {
    const asset = await prisma.asset.findUnique({
      where: {
        id: req.params.id,
      },
    });

    if (!asset) {
      return res.status(404).json({
        success: false,
        message: "Asset not found",
      });
    }

    const result = await checkHealth(asset);

    return res.json({
      success: true,
      data: result,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};