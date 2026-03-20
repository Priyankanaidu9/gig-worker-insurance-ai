const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['worker', 'admin'],
    default: 'worker'
  },
  phone: String,
  deliveryPlatform: String, // e.g. Swiggy, Zomato, Amazon, Zepto
  workingLocation: String, // city or coordinates
  averageDailyIncome: Number,
  historicalWeatherRisk: {
    type: Number,
    default: 0
  },
  pollutionLevel: {
    type: Number,
    default: 0
  },
  disruptionHistory: {
    type: Number,
    default: 0
  },
  reputationScore: {
    type: Number,
    default: 0
  },
  activePolicy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Policy'
  },
  address: String,
  city: String,
  state: String,
  zipCode: String,
  document: String,
  gigPlatforms: [String], // uber, doordash, instacart, etc
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
