const { handleVercelApi } = require("../server");

module.exports = async function handler(request, response) {
  await handleVercelApi(request, response);
};
