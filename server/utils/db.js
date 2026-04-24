const mongoose = require("mongoose");

let cached = false;

async function connectDB(uri) {
  if (!uri) {
    console.warn("MONGO_URI not set. Database-backed APIs may fail.");
    return false;
  }

  if (cached || mongoose.connection.readyState === 1) {
    return true;
  }

  try {
    await mongoose.connect(uri);
    cached = true;
    console.log("MongoDB connected");
    return true;
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    return false;
  }
}

module.exports = connectDB;
