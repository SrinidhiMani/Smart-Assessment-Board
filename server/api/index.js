const connectDB = require("../utils/db");
const app = require("../app");

let isInitialized = false;

module.exports = async (req, res) => {
  if (!isInitialized) {
    await connectDB(process.env.MONGO_URI);
    isInitialized = true;
  }
  return app(req, res);
};
