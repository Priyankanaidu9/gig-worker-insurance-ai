const mongoose = require('mongoose');
const User = require('./src/models/User');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/gig-worker-insurance', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing users
    await User.deleteMany({});

    // Create admin user
    const admin = new User({
      name: 'Admin User',
      email: 'admin@insurance.com',
      password: 'admin123',
      role: 'admin',
      phone: '1234567890'
    });
    await admin.save();
    console.log('✅ Admin created: admin@insurance.com / admin123');

    // Create worker users
    const worker1 = new User({
      name: 'Rajesh Kumar',
      email: 'rajesh@worker.com',
      password: 'worker123',
      role: 'worker',
      phone: '9876543210',
      deliveryPlatform: 'Swiggy',
      workingLocation: 'Mumbai',
      averageDailyIncome: 800,
      gigPlatforms: ['Uber', 'DoorDash']
    });
    await worker1.save();
    console.log('✅ Worker created: rajesh@worker.com / worker123');

    const worker2 = new User({
      name: 'Priya Sharma',
      email: 'priya@worker.com',
      password: 'worker123',
      role: 'worker',
      phone: '8765432109',
      deliveryPlatform: 'Zomato',
      workingLocation: 'Delhi',
      averageDailyIncome: 650,
      gigPlatforms: ['Instacart', 'TaskRabbit']
    });
    await worker2.save();
    console.log('✅ Worker created: priya@worker.com / worker123');

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
