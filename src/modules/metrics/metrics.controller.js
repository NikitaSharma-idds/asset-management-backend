const healthService = require("./metrics.service");

const getMetrics = async (req, res) => {
  const metrics = await healthService.getMetrics();

  res.json({
    success: true,
    data: metrics
  });
};

module.exports = {
  getMetrics
};