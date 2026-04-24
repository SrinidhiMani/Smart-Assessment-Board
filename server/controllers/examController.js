const { v4: uuidv4 } = require("uuid");
const ExamAttempt = require("../models/ExamAttempt");
const Question = require("../models/Question");
const BlockchainRecord = require("../models/BlockchainRecord");
const { createBlock } = require("../utils/blockchain");
const { getDifficultyFromAccuracy, summarizeWeakAreas } = require("../utils/adaptiveEngine");

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function plagiarismScore(text = "") {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length < 5) return 0;
  const uniq = new Set(words);
  return Math.max(0, Math.round((1 - uniq.size / words.length) * 100));
}

async function getSubjects(req, res) {
  res.json({
    subjects: ["DSA", "DBMS", "Networks"],
  });
}

async function startExam(req, res, next) {
  try {
    const { subject, secretCode, faceVerified } = req.body;

    if (!faceVerified) {
      return res.status(400).json({ message: "Face verification required" });
    }

    if (secretCode !== process.env.EXAM_SECRET_CODE) {
      return res.status(400).json({ message: "Invalid exam secret code" });
    }

    const pool = await Question.find({ subject });
    if (pool.length < 25) {
      return res.status(400).json({ message: "Insufficient questions in pool. Run seed script." });
    }

    const selected = shuffle(pool).slice(0, 25);
    const attempt = await ExamAttempt.create({
      student: req.user.id,
      subject,
      questionIds: selected.map((q) => q._id),
      total: 25,
      answers: selected.map((q) => ({ questionId: q._id, selected: null, markedForReview: false })),
      suspiciousEvents: [],
    });

    const payload = selected.map((q) => ({
      id: q._id,
      question: q.question,
      options: q.options,
      difficulty: q.difficulty,
      topic: q.topic,
    }));

    res.status(201).json({ attemptId: attempt._id, questions: payload });
  } catch (error) {
    next(error);
  }
}

async function getAttempt(req, res, next) {
  try {
    const attempt = await ExamAttempt.findById(req.params.attemptId).populate("questionIds");
    if (!attempt) return res.status(404).json({ message: "Attempt not found" });
    if (String(attempt.student) !== req.user.id) return res.status(403).json({ message: "Forbidden" });

    const questions = attempt.questionIds.map((q) => {
      const answer = attempt.answers.find((a) => String(a.questionId) === String(q._id));
      return {
        id: q._id,
        question: q.question,
        options: q.options,
        topic: q.topic,
        difficulty: q.difficulty,
        selected: answer?.selected ?? null,
        markedForReview: answer?.markedForReview ?? false,
      };
    });

    const answeredCount = attempt.answers.filter((a) => Number.isInteger(a.selected)).length;
    const accuracy = answeredCount ? answeredCount / attempt.total : 0;

    res.json({
      attemptId: attempt._id,
      subject: attempt.subject,
      difficultySuggestion: getDifficultyFromAccuracy(accuracy),
      questions,
    });
  } catch (error) {
    next(error);
  }
}

async function saveAnswer(req, res, next) {
  try {
    const { questionId, selected, markedForReview } = req.body;
    const attempt = await ExamAttempt.findById(req.params.attemptId);
    if (!attempt) return res.status(404).json({ message: "Attempt not found" });
    if (String(attempt.student) !== req.user.id) return res.status(403).json({ message: "Forbidden" });

    const answer = attempt.answers.find((a) => String(a.questionId) === String(questionId));
    if (!answer) return res.status(404).json({ message: "Question not in attempt" });

    answer.selected = Number.isInteger(selected) ? selected : null;
    answer.markedForReview = Boolean(markedForReview);

    await attempt.save();
    res.json({ message: "Saved" });
  } catch (error) {
    next(error);
  }
}

async function reviewAttempt(req, res, next) {
  try {
    const attempt = await ExamAttempt.findById(req.params.attemptId).populate("questionIds");
    if (!attempt) return res.status(404).json({ message: "Attempt not found" });
    if (String(attempt.student) !== req.user.id) return res.status(403).json({ message: "Forbidden" });

    const status = attempt.questionIds.map((q) => {
      const answer = attempt.answers.find((a) => String(a.questionId) === String(q._id));
      return {
        questionId: q._id,
        question: q.question,
        selected: answer?.selected,
        status: Number.isInteger(answer?.selected) ? "answered" : "not_answered",
        markedForReview: answer?.markedForReview,
      };
    });

    res.json({ status });
  } catch (error) {
    next(error);
  }
}

async function proctorEvent(req, res, next) {
  try {
    const attempt = await ExamAttempt.findById(req.params.attemptId);
    if (!attempt) return res.status(404).json({ message: "Attempt not found" });

    const event = {
      type: req.body.type,
      detail: req.body.detail || "",
      createdAt: new Date(),
    };

    attempt.suspiciousEvents.push(event);
    await attempt.save();

    const io = req.app.get("io");
    io.to("admins").emit("proctor-alert", {
      attemptId: attempt._id,
      studentId: attempt.student,
      subject: attempt.subject,
      ...event,
    });

    res.json({ message: "Event recorded" });
  } catch (error) {
    next(error);
  }
}

async function submitAttempt(req, res, next) {
  try {
    const { confirmReviewed, submissionText } = req.body;
    if (!confirmReviewed) {
      return res.status(400).json({ message: "Please confirm review before submit" });
    }

    const attempt = await ExamAttempt.findById(req.params.attemptId).populate("questionIds");
    if (!attempt) return res.status(404).json({ message: "Attempt not found" });
    if (String(attempt.student) !== req.user.id) return res.status(403).json({ message: "Forbidden" });

    let score = 0;
    const details = attempt.questionIds.map((q) => {
      const ans = attempt.answers.find((a) => String(a.questionId) === String(q._id));
      const isCorrect = ans && ans.selected === q.correctOption;
      if (isCorrect) score += 1;
      return {
        questionId: q._id,
        question: q.question,
        correctAnswer: q.options[q.correctOption],
        studentAnswer: Number.isInteger(ans?.selected) ? q.options[ans.selected] : "Not Answered",
        explanation: q.explanation,
        isCorrect,
      };
    });

    attempt.score = score;
    attempt.submittedAt = new Date();
    attempt.weakAreas = summarizeWeakAreas(attempt.questionIds, attempt.answers);
    attempt.certificateId = `SAB-${uuidv4().slice(0, 8).toUpperCase()}`;

    await attempt.save();

    const ranks = await ExamAttempt.find({ subject: attempt.subject, submittedAt: { $ne: null } })
      .sort({ score: -1, submittedAt: 1 })
      .select("_id score");

    const rank = ranks.findIndex((r) => String(r._id) === String(attempt._id)) + 1;
    attempt.rank = rank || ranks.length;
    await attempt.save();

    const block = createBlock({
      attemptId: attempt._id,
      studentId: attempt.student,
      score: attempt.score,
      total: attempt.total,
    });

    await BlockchainRecord.create({
      attemptId: attempt._id,
      studentId: attempt.student,
      hash: block.hash,
      previousHash: block.previousHash,
      timestamp: block.timestamp,
      index: block.index,
    });

    res.json({
      score: attempt.score,
      total: attempt.total,
      rank: attempt.rank,
      details,
      weakAreas: attempt.weakAreas,
      certificateId: attempt.certificateId,
      suspiciousEvents: attempt.suspiciousEvents,
      plagiarismScore: plagiarismScore(submissionText || ""),
      blockchainHash: block.hash,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getSubjects,
  startExam,
  getAttempt,
  saveAnswer,
  reviewAttempt,
  proctorEvent,
  submitAttempt,
};

