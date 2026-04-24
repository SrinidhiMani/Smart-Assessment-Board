const express = require("express");
const auth = require("../middleware/auth");
const {
  getSubjects,
  startExam,
  getAttempt,
  saveAnswer,
  reviewAttempt,
  proctorEvent,
  submitAttempt,
} = require("../controllers/examController");

const router = express.Router();

router.get("/subjects", auth(), getSubjects);
router.post("/start", auth("student"), startExam);
router.get("/attempt/:attemptId", auth("student"), getAttempt);
router.put("/attempt/:attemptId/answer", auth("student"), saveAnswer);
router.post("/attempt/:attemptId/review", auth("student"), reviewAttempt);
router.post("/attempt/:attemptId/proctor-event", auth(), proctorEvent);
router.post("/attempt/:attemptId/submit", auth("student"), submitAttempt);

module.exports = router;

