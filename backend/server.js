const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./src/config/database');
const { startMonitor } = require('./src/services/disruptionMonitor');
const authRoutes = require('./src/routes/authRoutes');
const policyRoutes = require('./src/routes/policyRoutes');
const disruptionRoutes = require('./src/routes/disruptionRoutes');
const claimRoutes = require('./src/routes/claimRoutes');
const adminRoutes = require('./src/routes/adminRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect Database
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/policies', policyRoutes);
app.use('/api/disruptions', disruptionRoutes);
app.use('/api/claims', claimRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Database connected`);
  console.log(`API available at http://localhost:${PORT}/api`);
  // start background disruption monitor
  startMonitor();
});
