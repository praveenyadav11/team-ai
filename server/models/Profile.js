const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true, // enforces one profile per user
  },
  bio: {
    type: String,
    maxlength: 600,
    default: "",
  },
  college: {
    type: String,
    required: [true, "College name is required"],
    trim: true,
  },
  year: {
    type: String,
    enum: ["1st Year", "2nd Year", "3rd Year", "4th Year", "Graduated"],
    required: [true, "Year is required"],
  },
  skills: {
    type: [String],
    default: [],
  },
  github: {
    type: String,
    default: "",
  },
  linkedin: {
    type: String,
    default: "",
  },
}, {
  timestamps: true
});

module.exports = mongoose.model("Profile", profileSchema);