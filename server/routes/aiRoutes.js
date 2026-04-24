const express = require("express");
const auth = require("../middleware/auth");
const {
  getSummary,
  chatbot,
  personalizedFeedback,
  generateQuestions,
} = require("../controllers/aiController");

const router = express.Router();

router.post("/summary", auth(), getSummary);
router.post("/chat", auth(), chatbot);
router.post("/feedback", auth(), personalizedFeedback);
router.post("/generate-questions", auth("admin"), generateQuestions);

module.exports = router;

