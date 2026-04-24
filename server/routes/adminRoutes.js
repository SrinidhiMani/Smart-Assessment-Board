const express = require("express");
const auth = require("../middleware/auth");
const { liveMonitoring, leaderboard, analytics } = require("../controllers/adminController");

const router = express.Router();

router.get("/monitoring", auth("admin"), liveMonitoring);
router.get("/leaderboard", auth(), leaderboard);
router.get("/analytics", auth("admin"), analytics);

module.exports = router;

