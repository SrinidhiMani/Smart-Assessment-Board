const mongoose = require("mongoose");

const blockchainRecordSchema = new mongoose.Schema(
  {
    attemptId: { type: mongoose.Schema.Types.ObjectId, ref: "ExamAttempt", required: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    hash: { type: String, required: true },
    previousHash: { type: String, required: true },
    timestamp: { type: String, required: true },
    index: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BlockchainRecord", blockchainRecordSchema);

