const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

router.post('/api/messages', async (req, res) => {
  try {
    const newMessage = new Message(req.body);
    await newMessage.save();
    res.status(201).json({ message: 'Message saved successfully!' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save message.' });
  }
});

module.exports = router;
