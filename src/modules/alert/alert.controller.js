const service = require("./alert.service");

const getAlerts = async (req, res) => {
  const alerts = await service.getAlerts();

  res.json({
    success: true,
    data: alerts,
  });
};

const getActiveAlerts = async (req, res) => {
  const alerts = await service.getActiveAlerts();

  res.json({
    success: true,
    data: alerts,
  });
};

const resolveAlert = async (req, res) => {
  const alert = await service.resolveAlert(req.params.id);

  res.json({
    success: true,
    message: "Alert resolved successfully",
    data: alert,
  });
};

module.exports = {
  getAlerts,
  getActiveAlerts,
  resolveAlert,
};