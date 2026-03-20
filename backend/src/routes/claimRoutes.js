const express = require('express');
const { getWorkerClaims, getAllClaims, updateClaimStatus } = require('../controllers/claimController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/me', auth, getWorkerClaims);
router.get('/', auth, getAllClaims);
router.patch('/:claimId', auth, updateClaimStatus);

module.exports = router;
