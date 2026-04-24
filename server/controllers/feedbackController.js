const Feedback = require("../models/Feedback");

async function submitFeedback(req, res, next) {
  try {
    const { attemptId, rating, comments } = req.body;
    if (!attemptId || !rating) {
      return res.status(400).json({ message: "attemptId and rating are required" });
    }

    const feedback = await Feedback.create({
      student: req.user.id,
      attempt: attemptId,
      rating,
      comments: comments || "",
    });

    res.status(201).json({ message: "Feedback saved", feedback });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  submitFeedback,
};

