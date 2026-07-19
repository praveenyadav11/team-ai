const express = require("express");
const {
  createProfile,
  getMyProfile,
  updateProfile,
  getProfileByUserId,
} = require("../controllers/profileController");
const {
  protect
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createProfile);
router.get("/me", protect, getMyProfile);
router.put("/", protect, updateProfile);
router.get("/:userId", protect, getProfileByUserId);

module.exports = router;