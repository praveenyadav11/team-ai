const Event = require("../models/Event");

// @desc    Create a new event/opportunity
// @route   POST /api/events
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      mode,
      location,
      eventDate,
      registrationDeadline,
      applyLink,
      tags,
    } = req.body;

    if (!title || !description || !category || !mode || !eventDate || !registrationDeadline || !applyLink) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    const event = await Event.create({
      title,
      description,
      category,
      mode,
      location,
      eventDate,
      registrationDeadline,
      applyLink,
      tags,
      postedBy: req.user._id,
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Get all events with optional filters
// @route   GET /api/events?category=&mode=&startDate=&endDate=&search=
const getEvents = async (req, res) => {
  try {
    const {
      category,
      mode,
      startDate,
      endDate,
      search
    } = req.query;

    const query = {};

    if (category) query.category = category;
    if (mode) query.mode = mode;

    if (startDate || endDate) {
      query.eventDate = {};
      if (startDate) query.eventDate.$gte = new Date(startDate);
      if (endDate) query.eventDate.$lte = new Date(endDate);
    }

    if (search) {
      query.$text = {
        $search: search
      };
    }

    const events = await Event.find(query)
      .populate("postedBy", "name")
      .sort({
        eventDate: 1
      }); // soonest events first

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Get a single event by ID
// @route   GET /api/events/:id
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate("postedBy", "name");

    if (!event) {
      return res.status(404).json({
        message: "Event not found"
      });
    }

    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// @desc    Delete an event (only the student who posted it)
// @route   DELETE /api/events/:id
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found"
      });
    }

    if (event.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Not authorized to delete this event"
      });
    }

    await event.deleteOne();
    res.status(200).json({
      message: "Event deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// @desc    Get events posted by the logged-in user
// @route   GET /api/events/my
const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({
      postedBy: req.user._id
    }).sort({
      createdAt: -1
    });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createEvent,
  getEvents,
  getEventById,
  deleteEvent,
  getMyEvents
};