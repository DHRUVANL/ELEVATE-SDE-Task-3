const express = require('express');
const router = express.Router();
const { verifyCertificate } = require('../controllers/certificateController');

// 3. Verify Certificate
// GET /api/certificates/verify/:certificateId
router.get('/verify/:certificateId', verifyCertificate);

module.exports = router;
