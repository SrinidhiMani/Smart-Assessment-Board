const express = require("express");
const auth = require("../middleware/auth");
const { submitFeedback } = require("../controllers/feedbackController");

const router = express.Router();

router.post("/", auth("student"), submitFeedback);

module.exports = router;

