const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Description is required"],
  },
  category: {
    type: String,
    enum: ["Hackathon", "Coding Contest", "Workshop", "Webinar", "Other"],
    required: [true, "Category is required"],
  },
  mode: {
    type: String,
    enum: ["Online", "Offline"],
    required: [true, "Mode is required"],
  },
  location: {
    type: String,
    default: "", // only relevant if mode === "Offline"
  },
  eventDate: {
    type: Date,
    required: [true, "Event date is required"],
  },
  registrationDeadline: {
    type: Date,
    required: [true, "Registration deadline is required"],
  },
  applyLink: {
    type: String,
    required: [true, "Apply link is required"],
  },
  tags: {
    type: [String],
    default: [], // e.g. skills relevant to the event, used later for AI recommendations
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
}, {
  timestamps: true
});

// Index fields we will filter/search on frequently
eventSchema.index({
  category: 1,
  mode: 1,
  eventDate: 1
});
eventSchema.index({
  title: "text"
});

module.exports = mongoose.model("Event", eventSchema);