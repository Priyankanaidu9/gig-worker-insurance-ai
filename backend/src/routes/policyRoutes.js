const express = require('express');
const { activatePolicy, getMyPolicy } = require('../controllers/policyController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/activate', auth, activatePolicy);
router.get('/me', auth, getMyPolicy);

module.exports = router;
