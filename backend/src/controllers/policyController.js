const Policy = require('../models/Policy');
const User = require('../models/User');

// Simple premium calculation based on risk score
const calculatePremium = (basePrice, riskScore) => {
  let adjustment = 0;
  switch (riskScore) {
    case 'Low':
      adjustment = 0;
      break;
    case 'Medium':
      adjustment = basePrice * 0.2;
      break;
    case 'High':
      adjustment = basePrice * 0.5;
      break;
    default:
      adjustment = 0;
  }
  return basePrice + adjustment;
};

exports.activatePolicy = async (req, res) => {
  try {
    const workerId = req.userId;
    const {
      weeklyPremium, // optional override from client
      maxDailyCompensation
    } = req.body;

    const worker = await User.findById(workerId);
    if (!worker) return res.status(404).json({ error: 'Worker not found' });

    // if worker already has active policy
    if (worker.activePolicy) {
      const existing = await Policy.findById(worker.activePolicy);
      if (existing && existing.status === 'active') {
        return res.status(400).json({ error: 'Active policy already exists' });
      }
    }

    // risk score from ML service
    let riskScore = 'Low';
    try {
      const axios = require('axios');
      const mlRes = await axios.post(
        process.env.ML_SERVICE_URL || 'http://localhost:5000/risk',
        {
          location: worker.workingLocation,
          historicalWeatherRisk: worker.historicalWeatherRisk || 0,
          pollutionLevel: worker.pollutionLevel || 0,
          disruptionHistory: worker.disruptionHistory || 0
        }
      );
      if (mlRes.data && mlRes.data.riskScore) {
        riskScore = mlRes.data.riskScore;
      }
    } catch (err) {
      console.warn('ML service unreachable, using default risk');
    }
    const basePrice = 100; // example base
    const computedPremium = calculatePremium(basePrice, riskScore);

    const startDate = new Date();
    const expiryDate = new Date();
    expiryDate.setDate(startDate.getDate() + 7);

    const policy = new Policy({
      worker: workerId,
      startDate,
      expiryDate,
      weeklyPremium: weeklyPremium || computedPremium,
      maxDailyCompensation: maxDailyCompensation || worker.averageDailyIncome || 0,
      riskScore
    });

    await policy.save();

    // update user
    worker.activePolicy = policy._id;
    await worker.save();

    res.status(201).json(policy);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMyPolicy = async (req, res) => {
  try {
    const workerId = req.userId;
    const worker = await User.findById(workerId).populate('activePolicy');
    if (!worker) return res.status(404).json({ error: 'Worker not found' });
    res.json(worker.activePolicy);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
