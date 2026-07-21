const Team = require("../models/Team");
const Profile = require("../models/Profile");
const {
  getCompatibilityScore
} = require("../services/aiService");

// @desc    Create a new team
// @route   POST /api/teams
const createTeam = async (req, res) => {
  try {
    const {
      name,
      description,
      requiredSkills,
      maxSize
    } = req.body;

    if (!name || !maxSize) {
      return res.status(400).json({
        message: "Name and max size are required"
      });
    }

    const team = await Team.create({
      name,
      description,
      requiredSkills,
      maxSize,
      leader: req.user._id,
      members: [{
        user: req.user._id
      }], // leader is automatically the first member
    });

    res.status(201).json(team);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Get all teams (browse)
// @route   GET /api/teams
const getTeams = async (req, res) => {
  try {
    const teams = await Team.find()
      .populate("leader", "name")
      .populate("members.user", "name")
      .sort({
        createdAt: -1
      });

    res.status(200).json(teams);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Get single team by ID
// @route   GET /api/teams/:id
const getTeamById = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id)
      .populate("leader", "name email")
      .populate("members.user", "name email")
      .populate("joinRequests.user", "name email");

    if (!team) {
      return res.status(404).json({
        message: "Team not found"
      });
    }

    res.status(200).json(team);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Request to join a team
// @route   POST /api/teams/:id/join
const requestToJoin = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) return res.status(404).json({
      message: "Team not found"
    });

    const userId = req.user._id.toString();

    if (team.leader.toString() === userId) {
      return res.status(400).json({
        message: "You are already the leader of this team"
      });
    }

    const isMember = team.members.some((m) => m.user.toString() === userId);
    if (isMember) {
      return res.status(400).json({
        message: "You are already a member of this team"
      });
    }

    const existingRequest = team.joinRequests.find((r) => r.user.toString() === userId);
    if (existingRequest && existingRequest.status === "pending") {
      return res.status(400).json({
        message: "Join request already pending"
      });
    }

    if (team.members.length >= team.maxSize) {
      return res.status(400).json({
        message: "Team is full"
      });
    }

    if (existingRequest) {
      // Re-requesting after a previous rejection — reset to pending
      existingRequest.status = "pending";
      existingRequest.requestedAt = Date.now();
    } else {
      team.joinRequests.push({
        user: req.user._id
      });
    }

    await team.save();
    res.status(200).json({
      message: "Join request sent"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Approve a join request (leader only)
// @route   PUT /api/teams/:id/requests/:userId/approve
const approveRequest = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) return res.status(404).json({
      message: "Team not found"
    });

    if (team.leader.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Only the team leader can approve requests"
      });
    }

    if (team.members.length >= team.maxSize) {
      return res.status(400).json({
        message: "Team is already full"
      });
    }

    const request = team.joinRequests.find(
      (r) => r.user.toString() === req.params.userId && r.status === "pending"
    );

    if (!request) {
      return res.status(404).json({
        message: "No pending request from this user"
      });
    }

    request.status = "approved";
    team.members.push({
      user: request.user
    });

    await team.save();
    res.status(200).json({
      message: "Request approved",
      team
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Reject a join request (leader only)
// @route   PUT /api/teams/:id/requests/:userId/reject
const rejectRequest = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) return res.status(404).json({
      message: "Team not found"
    });

    if (team.leader.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Only the team leader can reject requests"
      });
    }

    const request = team.joinRequests.find(
      (r) => r.user.toString() === req.params.userId && r.status === "pending"
    );

    if (!request) {
      return res.status(404).json({
        message: "No pending request from this user"
      });
    }

    request.status = "rejected";
    await team.save();
    res.status(200).json({
      message: "Request rejected"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Remove a member (leader only)
// @route   DELETE /api/teams/:id/members/:userId
const removeMember = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) return res.status(404).json({
      message: "Team not found"
    });

    if (team.leader.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Only the team leader can remove members"
      });
    }

    if (req.params.userId === team.leader.toString()) {
      return res.status(400).json({
        message: "Leader cannot remove themselves"
      });
    }

    team.members = team.members.filter((m) => m.user.toString() !== req.params.userId);
    await team.save();

    res.status(200).json({
      message: "Member removed",
      team
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Leave a team (member only, not leader)
// @route   POST /api/teams/:id/leave
const leaveTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) return res.status(404).json({
      message: "Team not found"
    });

    const userId = req.user._id.toString();

    if (team.leader.toString() === userId) {
      return res.status(400).json({
        message: "Leader cannot leave the team. Delete the team instead.",
      });
    }

    team.members = team.members.filter((m) => m.user.toString() !== userId);
    await team.save();

    res.status(200).json({
      message: "You left the team"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Delete team (leader only)
// @route   DELETE /api/teams/:id
const deleteTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) return res.status(404).json({
      message: "Team not found"
    });

    if (team.leader.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Only the team leader can delete the team"
      });
    }

    await team.deleteOne();
    res.status(200).json({
      message: "Team deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};






// @desc    Get AI compatibility score between logged-in student and a team
// @route   GET /api/teams/:id/compatibility
const getTeamCompatibility = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      user: req.user._id
    });
    if (!profile) {
      return res.status(404).json({
        message: "Complete your profile first"
      });
    }

    const team = await Team.findById(req.params.id);
    if (!team) {
      return res.status(404).json({
        message: "Team not found"
      });
    }

    const score = await getCompatibilityScore(profile.skills, team.requiredSkills);

    res.status(200).json({
      score
    });
  } catch (error) {
    if (error.code === "ECONNREFUSED" || error.code === "ECONNABORTED") {
      return res.status(503).json({
        message: "AI service is unavailable"
      });
    }
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Get teams where the logged-in user is leader or member
// @route   GET /api/teams/my
const getMyTeams = async (req, res) => {
  try {
    const userId = req.user._id;

    const teams = await Team.find({
        $or: [{
          leader: userId
        }, {
          "members.user": userId
        }],
      })
      .populate("leader", "name")
      .populate("members.user", "name")
      .sort({
        createdAt: -1
      });

    res.status(200).json(teams);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
module.exports = {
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
  getMyTeams

};