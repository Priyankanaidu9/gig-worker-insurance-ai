const axios = require('axios');
const Disruption = require('../models/Disruption');
const User = require('../models/User');
const Claim = require('../models/Claim');

// simple random simulation of API data
const checkExternalAPIs = async () => {
  try {
    // In a real implementation we would call weather/pollution/traffic APIs
    // For demo, we randomly generate a disruption event in a known location
    const locations = ['Mumbai', 'Delhi', 'Bengaluru', 'Kolkata'];
    const types = ['weather', 'pollution', 'social', 'traffic'];
    const index = Math.floor(Math.random() * locations.length);
    const type = types[Math.floor(Math.random() * types.length)];
    const location = locations[index];

    console.log('Monitoring detected disruption', type, location);

    // create disruption and claims much like simulateDisruption
    const disruption = new Disruption({
      type,
      location,
      severity: Math.floor(Math.random() * 10) + 1,
      thresholdCrossed: true,
      startDate: new Date()
    });
    await disruption.save();

    const workers = await User.find({ workingLocation: location }).populate('activePolicy');
    for (const w of workers) {
      if (w.activePolicy && w.activePolicy.status === 'active') {
        const claimAmount = w.activePolicy.maxDailyCompensation || 0;
        const baseClaim = new Claim({
          worker: w._id,
          policy: w.activePolicy._id,
          disruption: disruption._id,
          amount: claimAmount
        });
        // simple assumption: auto approve
        baseClaim.status = 'paid';
        await baseClaim.save();
      }
    }
  } catch (err) {
    console.error('Monitor error', err.message);
  }
};

const startMonitor = () => {
  // run every minute for demo
  setInterval(checkExternalAPIs, 60 * 1000);
};

module.exports = { startMonitor };
