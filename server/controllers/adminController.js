const ExamAttempt = require("../models/ExamAttempt");
const Feedback = require("../models/Feedback");

async function liveMonitoring(req, res, next) {
  try {
    const attempts = await ExamAttempt.find({})
      .populate("student", "name email")
      .sort({ updatedAt: -1 })
      .limit(20);

    const data = attempts.map((a) => ({
      attemptId: a._id,
      student: a.student,
      subject: a.subject,
      suspiciousCount: a.suspiciousEvents.length,
      latestEvent: a.suspiciousEvents[a.suspiciousEvents.length - 1] || null,
      score: a.score,
      submittedAt: a.submittedAt,
    }));

    res.json({ attempts: data });
  } catch (error) {
    next(error);
  }
}

async function leaderboard(req, res, next) {
  try {
    const filter = req.query.subject ? { subject: req.query.subject } : {};
    const attempts = await ExamAttempt.find({ ...filter, submittedAt: { $ne: null } })
      .populate("student", "name")
      .sort({ score: -1, submittedAt: 1 })
      .limit(20);

    res.json({
      leaderboard: attempts.map((a, idx) => ({
        rank: idx + 1,
        student: a.student?.name || "Unknown",
        subject: a.subject,
        score: a.score,
        total: a.total,
      })),
    });
  } catch (error) {
    next(error);
  }
}

async function analytics(req, res, next) {
  try {
    const attempts = await ExamAttempt.find({ submittedAt: { $ne: null } });
    const totalAttempts = attempts.length;
    const avgScore = totalAttempts
      ? attempts.reduce((sum, a) => sum + a.score, 0) / totalAttempts
      : 0;

    const suspiciousEvents = attempts.reduce((sum, a) => sum + a.suspiciousEvents.length, 0);

    const feedbacks = await Feedback.find({});
    const avgRating = feedbacks.length
      ? feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length
      : 0;

    res.json({
      totalAttempts,
      avgScore: Number(avgScore.toFixed(2)),
      suspiciousEvents,
      avgRating: Number(avgRating.toFixed(2)),
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  liveMonitoring,
  leaderboard,
  analytics,
};

