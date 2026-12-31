const express = require("express");
const Contact = require("../models/Contact");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// @route   POST /api/contact
// @desc    Save a contact form message in MongoDB
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in name, email, and message.",
      });
    }

    const newMessage = await Contact.create({
      name,
      email,
      subject: subject || "General Inquiry",
      message,
    });

    res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!",
      data: newMessage,
    });
  } catch (error) {
    console.error("Contact Form Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while sending message.",
    });
  }
});

// @route   GET /api/contact
// @desc    Admin views all contact messages
router.get("/", protect, authorizeRoles("admin"), async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: messages.length,
      messages,
    });
  } catch (error) {
    console.error("Get Messages Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while fetching messages.",
    });
  }
});

module.exports = router;