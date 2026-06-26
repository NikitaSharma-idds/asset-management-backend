const si = require("systeminformation");

const getMetrics = async () => {
  try {
    const cpu = await si.currentLoad();
    const memory = await si.mem();
    const disk = await si.fsSize();
    const os = await si.osInfo();
    const time = await si.time();

    return {
      status: "UP",

      cpu: {
        usage: Number(cpu.currentLoad.toFixed(2)),
        cores: cpu.cpus.length
      },

      memory: {
        total: memory.total,
        used: memory.used,
        free: memory.free,
        usage:
          Number(((memory.used / memory.total) * 100).toFixed(2))
      },

      disk: {
        total: disk[0].size,
        used: disk[0].used,
        free: disk[0].size - disk[0].used,
        usage: Number(disk[0].use.toFixed(2))
      },

      uptime: time.uptime,

      operatingSystem: {
        platform: os.platform,
        distro: os.distro,
        release: os.release
      }
    };
  } catch (err) {
    return {
      status: "DOWN",
      message: err.message
    };
  }
};

module.exports = {
  getMetrics
};