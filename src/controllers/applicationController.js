const db = require('../config/db');
const { generateApplicationId } = require('../utils/idGenerator');

// 1. POST /api/applications - Request Certificate
function requestCertificate(req, res, next) {
  try {
    const { name, phone, gender, city, state } = req.body;
    const applicationId = generateApplicationId();
    const status = 'Pending';
    const submittedAt = new Date().toISOString();

    const stmt = db.prepare(`
      INSERT INTO applications (applicationId, name, phone, gender, city, state, status, submittedAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(applicationId, name, phone, gender, city, state, status, submittedAt);

    return res.status(201).json({
      success: true,
      message: 'Certificate application submitted successfully',
      applicationId,
      status
    });
  } catch (error) {
    next(error);
  }
}

// 2. GET /api/applications/track/:applicationId - Track Application
function trackApplication(req, res, next) {
  try {
    const { applicationId } = req.params;

    if (!applicationId || !applicationId.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Application ID is required'
      });
    }

    const application = db.prepare(`
      SELECT 
        a.applicationId,
        a.name,
        a.phone,
        a.gender,
        a.city,
        a.state,
        a.status,
        a.submittedAt,
        a.rejectionReason,
        c.certificateId,
        c.issuedOn,
        c.status AS certificateStatus
      FROM applications a
      LEFT JOIN certificates c ON a.applicationId = c.applicationId
      WHERE a.applicationId = ?
    `).get(applicationId.trim());

    if (!application) {
      return res.status(404).json({
        success: false,
        message: `Application not found for ID: ${applicationId}`
      });
    }

    return res.status(200).json({
      success: true,
      applicationId: application.applicationId,
      id: application.applicationId,
      name: application.name,
      status: application.status,
      submittedAt: application.submittedAt,
      phone: application.phone,
      gender: application.gender,
      city: application.city,
      state: application.state,
      rejectionReason: application.rejectionReason || null,
      certificateId: application.certificateId || null,
      certificateStatus: application.certificateStatus || null
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  requestCertificate,
  trackApplication
};
