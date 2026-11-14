const express = require('express');
const router = express.Router();
const {
  adminLogin,
  listApplications,
  approveApplication,
  rejectApplication,
  listCertificates,
  revokeCertificate
} = require('../controllers/adminController');
const { requireAdminAuth } = require('../middleware/authMiddleware');
const { validateAdminLogin } = require('../middleware/validationMiddleware');

// 4. Admin Login
// POST /api/admin/login
router.post('/login', validateAdminLogin, adminLogin);

// 5. Admin List Applications
// GET /api/admin/applications
router.get('/applications', requireAdminAuth, listApplications);

// 6. Admin Approve Application
// PATCH /api/admin/applications/:applicationId/approve
router.patch('/applications/:applicationId/approve', requireAdminAuth, approveApplication);

// 7. Admin Reject Application
// PATCH /api/admin/applications/:applicationId/reject
router.patch('/applications/:applicationId/reject', requireAdminAuth, rejectApplication);

// 8. Admin List Certificates
// GET /api/admin/certificates
router.get('/certificates', requireAdminAuth, listCertificates);

// 9. Admin Revoke Certificate
// GET /api/admin/certificates/:certificateId/revoke (as specified in SRS)
// PATCH /api/admin/certificates/:certificateId/revoke (as HTTP REST alias)
router.get('/certificates/:certificateId/revoke', requireAdminAuth, revokeCertificate);
router.patch('/certificates/:certificateId/revoke', requireAdminAuth, revokeCertificate);

module.exports = router;
