const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const jwt = require('jsonwebtoken');

// Load environment variables for testing
process.env.PORT = '5001';
process.env.MONGODB_URI = 'mongodb://localhost:27017/ticket-classifier-test';
process.env.JWT_SECRET = 'test_secret_123';
process.env.OPENAI_API_KEY = 'invalid_or_missing_key'; // To test fallback mechanism

const authRoutes = require('./routes/authRoutes');
const ticketRoutes = require('./routes/ticketRoutes');
const chatRoutes = require('./routes/chatRoutes');

async function runTests() {
  console.log('🧪 Starting AI Copilot Support Ticket Backend Integration Tests...\n');

  // Connect to test database
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Test Database');
  } catch (err) {
    console.error('❌ Failed to connect to MongoDB', err);
    process.exit(1);
  }

  // Clear test DB before starting
  await mongoose.connection.dropDatabase();
  console.log('🧹 Test database cleared.');

  // Set up Express App
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
  });
  app.use('/api', limiter);

  app.use('/api/auth', authRoutes);
  app.use('/api/tickets', ticketRoutes);
  app.use('/api/chat', chatRoutes);

  app.use((err, req, res, next) => {
    console.error('Server Error:', err.stack);
    res.status(500).json({ error: err.message || 'Something went wrong!' });
  });

  const server = app.listen(process.env.PORT, () => {
    console.log(`🚀 Test server listening on port ${process.env.PORT}`);
  });

  const baseUrl = `http://localhost:${process.env.PORT}/api`;
  let authToken = '';
  let ticketId = '';

  try {
    // 1. Test Register
    console.log('\n--- 1. Register User ---');
    const registerRes = await fetch(`${baseUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Operator',
        email: 'TEST.operator@supportflow.ai', // mix case to test lowercasing
        password: 'securePassword123'
      })
    });
    const registerData = await registerRes.json();
    console.log('Status:', registerRes.status);
    console.log('Response:', registerData);
    
    if (registerRes.status !== 201) throw new Error('Registration failed');
    if (registerData.email !== 'test.operator@supportflow.ai') throw new Error('Email not lowercased');
    if (registerData.role !== 'operator') throw new Error('Default role is not operator');
    if (!registerData.token) throw new Error('Token not returned');

    // 2. Test Login
    console.log('\n--- 2. Login User ---');
    const loginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test.operator@supportflow.ai',
        password: 'securePassword123'
      })
    });
    const loginData = await loginRes.json();
    console.log('Status:', loginRes.status);
    console.log('Response:', loginData);

    if (loginRes.status !== 200) throw new Error('Login failed');
    authToken = loginData.token;

    // 3. Test Ticket Classification (Technical Issue - Heuristic fallback)
    console.log('\n--- 3. Classify Ticket (Technical Issue - Fallback) ---');
    const classifyRes = await fetch(`${baseUrl}/tickets/classify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify({
        message: 'The website crashed when I tried to log in, this is extremely urgent!'
      })
    });
    const ticketData = await classifyRes.json();
    console.log('Status:', classifyRes.status);
    console.log('Response:', ticketData);

    if (classifyRes.status !== 201) throw new Error('Classification failed');
    if (ticketData.category !== 'Technical Issue') throw new Error('Expected Technical Issue category');
    if (ticketData.priority !== 'High') throw new Error('Expected High priority');
    ticketId = ticketData._id;

    // 4. Test Ticket Classification (Billing - Heuristic fallback)
    console.log('\n--- 4. Classify Ticket 2 (Billing - Fallback) ---');
    const classifyRes2 = await fetch(`${baseUrl}/tickets/classify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify({
        message: 'I want a refund for my last bill invoice'
      })
    });
    const ticketData2 = await classifyRes2.json();
    console.log('Status:', classifyRes2.status);
    console.log('Response:', ticketData2);

    if (classifyRes2.status !== 201) throw new Error('Classification 2 failed');
    if (ticketData2.category !== 'Billing') throw new Error('Expected Billing category');
    if (ticketData2.priority !== 'Medium') throw new Error('Expected Medium priority');

    // 5. Test Get Tickets with Filters
    console.log('\n--- 5. Get Tickets with Category Filter (Billing) ---');
    const getTicketsRes = await fetch(`${baseUrl}/tickets?category=Billing`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    const ticketsList = await getTicketsRes.json();
    console.log('Status:', getTicketsRes.status);
    console.log('Response Length:', ticketsList.length);
    console.log('First Ticket Category:', ticketsList[0]?.category);
    
    if (ticketsList.length !== 1 || ticketsList[0].category !== 'Billing') {
      throw new Error('Get tickets filter by category failed');
    }

    // 6. Test Get Stats
    console.log('\n--- 6. Get Telemetry Stats ---');
    const getStatsRes = await fetch(`${baseUrl}/tickets/stats`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    const statsData = await getStatsRes.json();
    console.log('Status:', getStatsRes.status);
    console.log('Response:', statsData);

    if (statsData.total !== 2) throw new Error('Expected total tickets to be 2');
    if (statsData.highPriority !== 1) throw new Error('Expected high priority count to be 1');
    if (statsData.categories.length !== 2) throw new Error('Expected 2 categories represented in stats');

    // 7. Test AI Chatbot
    console.log('\n--- 7. AI Chatbot (Fallback response) ---');
    const chatRes = await fetch(`${baseUrl}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'How do I log out?' }]
      })
    });
    const chatData = await chatRes.json();
    console.log('Status:', chatRes.status);
    console.log('Response:', chatData);

    if (chatRes.status !== 200) throw new Error('Chat API failed');
    if (!chatData.reply) throw new Error('Chat API reply is empty');

    // 8. Test Delete Ticket
    console.log('\n--- 8. Delete Ticket ---');
    const deleteRes = await fetch(`${baseUrl}/tickets/${ticketId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    const deleteData = await deleteRes.json();
    console.log('Status:', deleteRes.status);
    console.log('Response:', deleteData);

    if (deleteRes.status !== 200) throw new Error('Delete API failed');

    // Verify deletion
    const verifyStatsRes = await fetch(`${baseUrl}/tickets/stats`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    const verifyStatsData = await verifyStatsRes.json();
    if (verifyStatsData.total !== 1) throw new Error('Expected total tickets to be 1 after deletion');

    console.log('\n🎉 ALL TESTS PASSED SUCCESSFULLY! 🎉');

  } catch (error) {
    console.error('\n❌ TEST FAILED:', error.message);
  } finally {
    // Clean up
    console.log('\n🧹 Cleaning up test database and stopping server...');
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
    server.close();
  }
}

runTests();
