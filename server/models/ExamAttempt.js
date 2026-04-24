const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema(
  {
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: "Question", required: true },
    selected: { type: Number, default: null },
    markedForReview: { type: Boolean, default: false },
  },
  { _id: false }
);

const attemptSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    subject: { type: String, required: true },
    questionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
    answers: [answerSchema],
    score: { type: Number, default: 0 },
    total: { type: Number, default: 25 },
    rank: { type: Number, default: 0 },
    weakAreas: [{ type: String }],
    suspiciousEvents: [{
      type: { type: String },
      detail: String,
      createdAt: { type: Date, default: Date.now },
    }],
    certificateId: String,
    submittedAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("ExamAttempt", attemptSchema);

