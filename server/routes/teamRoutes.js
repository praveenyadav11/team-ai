const express = require("express");
const {
  createTeam,
  getTeams,
  getTeamById,
  requestToJoin,
  approveRequest,
  rejectRequest,
  removeMember,
  leaveTeam,
  deleteTeam,
  getTeamCompatibility,
  getMyTeams, // add this


} = require("../controllers/teamController");
const {
  protect
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createTeam);
router.get("/", protect, getTeams);
router.get("/my", protect, getMyTeams); // must come before "/:id"

router.get("/:id", protect, getTeamById);
router.post("/:id/join", protect, requestToJoin);
router.put("/:id/requests/:userId/approve", protect, approveRequest);
router.put("/:id/requests/:userId/reject", protect, rejectRequest);
router.delete("/:id/members/:userId", protect, removeMember);
router.post("/:id/leave", protect, leaveTeam);
router.delete("/:id", protect, deleteTeam);
router.get("/:id/compatibility", protect, getTeamCompatibility);

module.exports = router;