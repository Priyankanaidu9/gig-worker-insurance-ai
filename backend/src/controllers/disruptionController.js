const Disruption = require('../models/Disruption');
const User = require('../models/User');
const Claim = require('../models/Claim');

// helper to call fraud ML service
const assessFraud = async (claimData) => {
  try {
    const axios = require('axios');
    const res = await axios.post(
      process.env.ML_SERVICE_URL || 'http://localhost:5000/fraud',
      claimData
    );
    return res.data;
  } catch (err) {
    console.warn('Fraud service unreachable', err.message);
    return { confidenceScore: 0, decision: 'approve', reasons: [] };
  }
};

exports.getForWorker = async (req, res) => {
  try {
    const workerId = req.userId;
    const user = await User.findById(workerId);
    if (!user) return res.status(404).json({ error: 'Worker not found' });
    const disruptions = await Disruption.find({ location: user.workingLocation });
    res.json(disruptions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllDisruptions = async (req, res) => {
  try {
    if (req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    const disruptions = await Disruption.find();
    res.json(disruptions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.simulateDisruption = async (req, res) => {
  try {
    const { type, location, severity, description } = req.body;

    if (!type || !location) {
      return res.status(400).json({ error: 'type and location required' });
    }

    const disruption = new Disruption({
      type,
      location,
      severity,
      description,
      thresholdCrossed: true,
      startDate: new Date()
    });

    await disruption.save();

    // find affected workers
    const workers = await User.find({ workingLocation: location }).populate('activePolicy');
    const claims = [];

    for (const w of workers) {
      if (w.activePolicy && w.activePolicy.status === 'active') {
        const claimAmount = w.activePolicy.maxDailyCompensation || 0;
        const baseClaim = new Claim({
          worker: w._id,
          policy: w.activePolicy._id,
          disruption: disruption._id,
          amount: claimAmount
        });

        // run fraud detection
        const fraudResult = await assessFraud({
          workerLocation: w.workingLocation,
          disruptionLocation: location,
          amount: claimAmount,
          expectedAmount: w.averageDailyIncome || 0,
          frequency: w.disruptionHistory || 0,
          isDuplicate: false
        });

        baseClaim.confidenceScore = fraudResult.confidenceScore;
        if (fraudResult.decision === 'approve') {
          baseClaim.status = 'paid';
        } else {
          baseClaim.status = 'pending';
        }

        await baseClaim.save();
        claims.push(baseClaim);

        if (baseClaim.status === 'paid') {
          // simulate immediate payment
          const paymentService = require('../services/paymentService');
          await paymentService.processPayment(w._id.toString(), baseClaim.amount);
        }

        // update worker disruption history
        w.disruptionHistory = (w.disruptionHistory || 0) + 1;
        await w.save();
      }
    }

    res.json({ disruption, claims });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
