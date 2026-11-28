const express = require('express');
const router = express.Router();
const { requestCertificate, trackApplication } = require('../controllers/applicationController');
const { validateApplicationRequest } = require('../middleware/validationMiddleware');

// 1. Request Certificate
// POST /api/applications
router.post('/', validateApplicationRequest, requestCertificate);

// 2. Track Application
// GET /api/applications/track/:applicationId
router.get('/track/:applicationId', trackApplication);

module.exports = router;
