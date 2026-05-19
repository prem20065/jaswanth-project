require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ticket-classifier');
    const existingUser = await User.findOne({ email: 'admin@supportflow.ai' });
    
    if (!existingUser) {
      await User.create({
        name: 'Pro Admin',
        email: 'admin@supportflow.ai',
        password: 'password123',
        role: 'admin'
      });
      console.log('✅ Default admin user created: admin@supportflow.ai / password123');
    } else {
      console.log('✅ Admin user already exists: admin@supportflow.ai / password123');
    }
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding user:', error.message);
    process.exit(1);
  }
};

seedUser();
