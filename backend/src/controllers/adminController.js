const User = require('../models/User');
const Disruption = require('../models/Disruption');
const Claim = require('../models/Claim');

exports.getStats = async (req, res) => {
  try {
    if (req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    const workerCount = await User.countDocuments({ role: 'worker' });
    const disruptions = await Disruption.find();
    const claims = await Claim.find();
    const totalPayouts = claims.reduce((sum, c) => {
      if (c.status === 'paid' || c.status === 'approved') return sum + (c.amount || 0);
      return sum;
    }, 0);

    // build simple heatmap data by location: count of disruptions
    const heatmap = disruptions.reduce((map, d) => {
      map[d.location] = (map[d.location] || 0) + 1;
      return map;
    }, {});

    res.json({ workerCount, disruptionCount: disruptions.length, claimCount: claims.length, totalPayouts, heatmap });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
