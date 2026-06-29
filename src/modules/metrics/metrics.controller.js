const metricsService = require("./metrics.service");

const getMetrics = async (req, res) => {
  try {
    const results = await metricsService.getMetrics();

    return res.status(200).json({
      success: true,
      data: results,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch metrics",
    });
  }
};

module.exports = {
  getMetrics,
};