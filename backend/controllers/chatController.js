const { chatWithAI } = require('../services/openaiService');

exports.handleChat = async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Array of messages required' });
    }

    const aiResponse = await chatWithAI(messages);
    res.json({ reply: aiResponse });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
