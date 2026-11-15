const db = require('../config/db');

// 3. GET /api/certificates/verify/:certificateId - Verify Certificate
function verifyCertificate(req, res, next) {
  try {
    const { certificateId } = req.params;

    if (!certificateId || !certificateId.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Certificate ID is required'
      });
    }

    const cert = db.prepare(`
      SELECT 
        c.certificateId,
        c.applicationId,
        c.issuedOn,
        c.status,
        a.name,
        a.phone,
        a.gender,
        a.city,
        a.state
      FROM certificates c
      INNER JOIN applications a ON c.applicationId = a.applicationId
      WHERE c.certificateId = ?
    `).get(certificateId.trim());

    if (!cert) {
      return res.status(404).json({
        success: false,
        message: `Certificate not found for ID: ${certificateId}`
      });
    }

    return res.status(200).json({
      success: true,
      certificateId: cert.certificateId,
      id: cert.certificateId,
      name: cert.name,
      phone: cert.phone,
      issuedOn: cert.issuedOn,
      issuedAt: cert.issuedOn,
      status: cert.status,
      applicationId: cert.applicationId,
      city: cert.city,
      state: cert.state
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  verifyCertificate
};
