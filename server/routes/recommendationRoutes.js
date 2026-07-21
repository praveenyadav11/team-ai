const express = require("express");
const {
  getRecommendedEvents
} = require("../controllers/recommendationController");
const {
  protect
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/events", protect, getRecommendedEvents);

module.exports = router;