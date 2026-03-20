const express = require('express');
const { simulateDisruption } = require('../controllers/disruptionController');
const auth = require('../middleware/auth');

const router = express.Router();

// simulate or trigger a disruption (admin only maybe)
router.post('/simulate', auth, simulateDisruption);
// get disruptions affecting the logged-in worker
router.get('/me', auth, require('../controllers/disruptionController').getForWorker);
// admin route to list all disruptions
router.get('/', auth, require('../controllers/disruptionController').getAllDisruptions);

module.exports = router;
