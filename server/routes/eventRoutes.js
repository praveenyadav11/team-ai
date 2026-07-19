const express = require("express");
const {
  createEvent,
  getEvents,
  getEventById,
  deleteEvent,
} = require("../controllers/eventController");
const {
  protect
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createEvent);
router.get("/", protect, getEvents);
router.get("/:id", protect, getEventById);
router.delete("/:id", protect, deleteEvent);

module.exports = router;