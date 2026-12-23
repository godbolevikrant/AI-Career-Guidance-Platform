const express = require('express');
const ContactMessage = require('../models/ContactMessage');

const router = express.Router();

// Public contact form submission
router.post('/', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name?.trim() || !email?.trim() ||
        !subject?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required.'
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.'
      });
    }

    const savedMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Your message has been submitted successfully.',
      data: {
        id: savedMessage._id
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;