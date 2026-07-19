const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Team name is required"],
    trim: true,
  },
  description: {
    type: String,
    default: "",
  },
  requiredSkills: {
    type: [String],
    default: [], // used later for AI compatibility scoring
  },
  maxSize: {
    type: Number,
    required: [true, "Max team size is required"],
    min: [2, "Team must allow at least 2 members"],
    max: [10, "Team size cannot exceed 10"],
  },
  leader: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  members: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    joinedAt: {
      type: Date,
      default: Date.now,
    },
  }, ],
  joinRequests: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    requestedAt: {
      type: Date,
      default: Date.now,
    },
  }, ],
}, {
  timestamps: true
});

module.exports = mongoose.model("Team", teamSchema);