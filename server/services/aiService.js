const axios = require("axios");

const aiClient = axios.create({
  baseURL: process.env.AI_SERVICE_URL,
  timeout: 5000,
});

// Calls the AI service to rank events by relevance to a student's skills
const getEventRecommendations = async (studentSkills, events) => {
  const payload = {
    student_skills: studentSkills,
    events: events.map((e) => ({
      event_id: e._id.toString(),
      tags: e.tags
    })),
  };

  const {
    data
  } = await aiClient.post("/recommend-events", payload);
  return data; // [{ event_id, score }, ...] sorted by score desc
};

// Calls the AI service to compute a compatibility score for one team
const getCompatibilityScore = async (studentSkills, requiredSkills) => {
  const payload = {
    student_skills: studentSkills,
    required_skills: requiredSkills,
  };

  const {
    data
  } = await aiClient.post("/compatibility-score", payload);
  return data.score;
};

module.exports = {
  getEventRecommendations,
  getCompatibilityScore
};