const Claim = require('../models/Claim');

exports.getWorkerClaims = async (req, res) => {
  try {
    const workerId = req.userId;
    const claims = await Claim.find({ worker: workerId }).populate('disruption').populate('policy');
    res.json(claims);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllClaims = async (req, res) => {
  try {
    if (req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    const claims = await Claim.find().populate('worker').populate('disruption');
    res.json(claims);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateClaimStatus = async (req, res) => {
  try {
    const { claimId } = req.params;
    const { status } = req.body;
    const claim = await Claim.findById(claimId);
    if (!claim) return res.status(404).json({ error: 'Claim not found' });
    claim.status = status;
    if (status === 'paid') {
      claim.processedAt = new Date();
    }
    await claim.save();

    if (status === 'paid') {
      try {
        const paymentService = require('../services/paymentService');
        await paymentService.processPayment(claim.worker.toString(), claim.amount);
      } catch (e) {
        console.warn('Payment processing failed', e.message);
      }
    }

    // update worker reputation as a simple example
    const User = require('../models/User');
    const worker = await User.findById(claim.worker);
    if (worker) {
      if (status === 'approved' || status === 'paid') {
        worker.reputationScore = (worker.reputationScore || 0) + 1;
      } else if (status === 'rejected') {
        worker.reputationScore = (worker.reputationScore || 0) - 1;
      }
      await worker.save();
    }

    res.json(claim);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
