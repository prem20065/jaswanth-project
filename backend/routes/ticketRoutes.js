const express = require('express');
const { 
  classifyAndCreateTicket, 
  bulkClassifyTickets, 
  getTickets, 
  deleteTicket,
  getStats
} = require('../controllers/ticketController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/classify', protect, classifyAndCreateTicket);
router.post('/bulk-classify', protect, bulkClassifyTickets);
router.get('/', protect, getTickets);
router.get('/stats', protect, getStats);
router.delete('/:id', protect, deleteTicket);

module.exports = router;
