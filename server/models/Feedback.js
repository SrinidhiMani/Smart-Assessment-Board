const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    attempt: { type: mongoose.Schema.Types.ObjectId, ref: "ExamAttempt", required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comments: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Feedback", feedbackSchema);

