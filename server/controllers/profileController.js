const Profile = require("../models/Profile");

// @desc    Create profile for logged-in user
// @route   POST /api/profile
const createProfile = async (req, res) => {
  try {
    const existing = await Profile.findOne({
      user: req.user._id
    });
    if (existing) {
      return res.status(400).json({
        message: "Profile already exists"
      });
    }

    const {
      bio,
      college,
      year,
      skills,
      github,
      linkedin
    } = req.body;

    if (!college || !year) {
      return res.status(400).json({
        message: "College and year are required"
      });
    }

    const profile = await Profile.create({
      user: req.user._id,
      bio,
      college,
      year,
      skills,
      github,
      linkedin,
    });

    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Get logged-in user's profile
// @route   GET /api/profile/me
const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      user: req.user._id
    }).populate(
      "user",
      "name email role"
    );

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Update logged-in user's profile
// @route   PUT /api/profile
const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      user: req.user._id
    });

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    const {
      bio,
      college,
      year,
      skills,
      github,
      linkedin
    } = req.body;

    profile.bio = bio ?? profile.bio;
    profile.college = college ?? profile.college;
    profile.year = year ?? profile.year;
    profile.skills = skills ?? profile.skills;
    profile.github = github ?? profile.github;
    profile.linkedin = linkedin ?? profile.linkedin;

    const updated = await profile.save();
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Get any user's public profile by user ID (for future team-matching pages)
// @route   GET /api/profile/:userId
const getProfileByUserId = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      user: req.params.userId
    }).populate(
      "user",
      "name email role"
    );

    if (!profile) {
      return res.status(404).json({
        message: "Profile not found"
      });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createProfile,
  getMyProfile,
  updateProfile,
  getProfileByUserId,
};