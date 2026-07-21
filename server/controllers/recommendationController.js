const Profile = require("../models/Profile");
const Event = require("../models/Event");
const {
  getEventRecommendations
} = require("../services/aiService");

// @desc    Get AI-recommended events for the logged-in student
// @route   GET /api/recommendations/events
const getRecommendedEvents = async (req, res) => {
  try {
    const profile = await Profile.findOne({
      user: req.user._id
    });

    if (!profile) {
      return res.status(404).json({
        message: "Complete your profile to get recommendations"
      });
    }

    const events = await Event.find().populate("postedBy", "name");

    if (events.length === 0) {
      return res.status(200).json([]);
    }

    const rankings = await getEventRecommendations(profile.skills, events);

    // Merge AI scores back into full event objects
    const eventMap = new Map(events.map((e) => [e._id.toString(), e]));
    const rankedEvents = rankings
      .map((r) => ({
        ...eventMap.get(r.event_id) ?.toObject(),
        matchScore : r.score,
      }))
      .filter((e) => e._id); // drop any that failed to map

    res.status(200).json(rankedEvents);
  } catch (error) {
    if (error.code === "ECONNREFUSED" || error.code === "ECONNABORTED") {
      return res.status(503).json({
        message: "AI recommendation service is unavailable"
      });
    }
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getRecommendedEvents
};