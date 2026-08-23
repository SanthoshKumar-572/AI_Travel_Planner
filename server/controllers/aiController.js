const Trip = require('../models/Trip');
const { generateAIChatResponse } = require('../services/ai/geminiService');

// @route   POST /api/ai/chat
// @desc    Context-aware AI Travel Assistant Chat
// @access  Private
const chatAssistant = async (req, res, next) => {
  try {
    const { tripId, question } = req.body;

    if (!question) {
      return res.status(400).json({ message: 'Please enter a question for the assistant.' });
    }

    let trip = null;
    if (tripId) {
      trip = await Trip.findOne({ _id: tripId, user: req.user._id });
    }

    const reply = await generateAIChatResponse(trip, question);

    res.status(200).json({
      success: true,
      reply
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  chatAssistant
};
