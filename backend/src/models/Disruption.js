const mongoose = require('mongoose');

const disruptionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['weather', 'pollution', 'social', 'traffic'],
    required: true
  },
  description: String,
  location: String,
  severity: Number,
  startDate: Date,
  endDate: Date,
  thresholdCrossed: Boolean,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Disruption', disruptionSchema);
