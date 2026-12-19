const Contact = require("../models/Contact");
const ApiError = require("../utils/ApiError");

// POST /api/contact
const submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body || {};

    if (!name || !email || !message) {
      throw ApiError.badRequest("Name, email and message are required");
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      throw ApiError.badRequest("Please provide a valid email address");
    }

    if (String(message).trim().length < 10) {
      throw ApiError.badRequest("Message must be at least 10 characters");
    }

    const contact = await Contact.create({ name, email, subject, message });

    res.status(201).json({
      success: true,
      message: "Message received successfully",
      data: { id: contact._id },
    });
  } catch (err) {
    next(err);
  }
};
const listContactMessages = async (req, res, next) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: messages.length,
      messages,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitContactMessage, listContactMessages };
