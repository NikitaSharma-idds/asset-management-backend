const axios = require("axios");

const checkHealth = async (asset) => {
  try {
    const url = `${asset.protocol.toLowerCase()}://${asset.host}:${asset.port}`;

    console.log("Checking URL:", url);

    const response = await axios.get(url, {
      timeout: 5000,
    });

    if (response.status >= 200 && response.status < 300) {
      return {
        status: "UP",
        message: "Asset is reachable",
      };
    }

    return {
      status: "DOWN",
      message: `HTTP Status: ${response.status}`,
    };
  } catch (error) {
    return {
      status: "DOWN",
      message: error.message,
    };
  }
};

module.exports = {
  checkHealth,
};