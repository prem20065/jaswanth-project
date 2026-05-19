const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Billing', 'Technical Issue', 'Account', 'General Inquiry'],
    default: 'General Inquiry'
  },
  priority: { 
    type: String, 
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Resolved'],
    default: 'Open'
  }
}, { timestamps: true });

module.exports = mongoose.model('Ticket', ticketSchema);
