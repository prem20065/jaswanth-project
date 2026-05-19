const Ticket = require('../models/Ticket');
const { classifyTicket } = require('../services/openaiService');

exports.classifyAndCreateTicket = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Call OpenAI Service
    const aiResult = await classifyTicket(message);

    const ticket = await Ticket.create({
      userId: req.user.id,
      message,
      category: aiResult.category,
      priority: aiResult.priority
    });

    res.status(201).json({
      _id: ticket._id,
      message: ticket.message,
      category: ticket.category,
      priority: ticket.priority,
      status: ticket.status,
      createdAt: ticket.createdAt
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.bulkClassifyTickets = async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Array of messages required' });
    }

    const results = [];
    for (const msg of messages) {
      const aiResult = await classifyTicket(msg);
      const ticket = await Ticket.create({
        userId: req.user.id,
        message: msg,
        category: aiResult.category,
        priority: aiResult.priority
      });
      results.push(ticket);
    }

    res.status(201).json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTickets = async (req, res) => {
  try {
    const filters = {};
    if (req.query.category) filters.category = req.query.category;
    if (req.query.priority) filters.priority = req.query.priority;

    const tickets = await Ticket.find(filters).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }
    await ticket.deleteOne();
    res.json({ message: 'Ticket removed' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const total = await Ticket.countDocuments();
    const highPriority = await Ticket.countDocuments({ priority: 'High' });
    const categories = await Ticket.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);
    res.json({ total, highPriority, categories });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
