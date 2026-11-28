const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { generateCertificateId } = require('../utils/idGenerator');

// 4. POST /api/admin/login - Admin Login
function adminLogin(req, res, next) {
  try {
    const { username, password } = req.body;

    const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username);
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }

    const isMatch = bcrypt.compareSync(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password'
      });
    }

    const secret = process.env.JWT_SECRET || 'credvault_super_secret_jwt_key_2026_elevate';
    const token = jwt.sign(
      {
        id: admin.id,
        username: admin.username
      },
      secret,
      { expiresIn: '24h' }
    );

    return res.status(200).json({
      success: true,
      message: 'Admin login successful',
      token,
      admin: {
        id: admin.id,
        username: admin.username
      }
    });
  } catch (error) {
    next(error);
  }
}

// 5. GET /api/admin/applications - Admin List Applications
function listApplications(req, res, next) {
  try {
    const { status } = req.query;

    let query = `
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
        c.status AS certificateStatus
      FROM applications a
      LEFT JOIN certificates c ON a.applicationId = c.applicationId
    `;
    const params = [];

    if (status) {
      query += ' WHERE a.status = ?';
      params.push(status);
    }

    query += ' ORDER BY a.submittedAt DESC';

    const applications = db.prepare(query).all(...params).map(a => ({
      ...a,
      id: a.applicationId
    }));

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });
  } catch (error) {
    next(error);
  }
}

// 6. PATCH /api/admin/applications/:applicationId/approve - Admin Approve Application
function approveApplication(req, res, next) {
  try {
    const { applicationId } = req.params;

    const application = db.prepare('SELECT * FROM applications WHERE applicationId = ?').get(applicationId);
    if (!application) {
      return res.status(404).json({
        success: false,
        message: `Application not found for ID: ${applicationId}`
      });
    }

    // Check if certificate already exists for this application
    const existingCert = db.prepare('SELECT * FROM certificates WHERE applicationId = ?').get(applicationId);
    if (existingCert) {
      // If already approved, return existing certificate details
      return res.status(200).json({
        success: true,
        message: 'Application is already approved',
        applicationId,
        certificateId: existingCert.certificateId,
        status: 'Approved'
      });
    }

    const certificateId = generateCertificateId();
    const issuedOn = new Date().toISOString();

    const approveTransaction = db.transaction(() => {
      // 1. Update application status to Approved
      db.prepare(`
        UPDATE applications 
        SET status = 'Approved', rejectionReason = NULL 
        WHERE applicationId = ?
      `).run(applicationId);

      // 2. Insert new certificate record
      db.prepare(`
        INSERT INTO certificates (certificateId, applicationId, issuedOn, status)
        VALUES (?, ?, ?, 'Valid')
      `).run(certificateId, applicationId, issuedOn);
    });

    approveTransaction();

    return res.status(200).json({
      success: true,
      message: 'Application approved successfully',
      applicationId,
      certificateId,
      status: 'Approved'
    });
  } catch (error) {
    next(error);
  }
}

// 7. PATCH /api/admin/applications/:applicationId/reject - Admin Reject Application
function rejectApplication(req, res, next) {
  try {
    const { applicationId } = req.params;
    const { reason } = req.body || {};

    const application = db.prepare('SELECT * FROM applications WHERE applicationId = ?').get(applicationId);
    if (!application) {
      return res.status(404).json({
        success: false,
        message: `Application not found for ID: ${applicationId}`
      });
    }

    const rejectionReason = reason && typeof reason === 'string' ? reason.trim() : 'Application does not meet requirements';

    db.prepare(`
      UPDATE applications 
      SET status = 'Rejected', rejectionReason = ? 
      WHERE applicationId = ?
    `).run(rejectionReason, applicationId);

    return res.status(200).json({
      success: true,
      message: 'Application rejected successfully',
      applicationId,
      status: 'Rejected',
      reason: rejectionReason
    });
  } catch (error) {
    next(error);
  }
}

// 8. GET /api/admin/certificates - Admin List Certificates
function listCertificates(req, res, next) {
  try {
    const { status } = req.query;

    let query = `
      SELECT 
        c.certificateId,
        c.applicationId,
        c.issuedOn,
        c.status,
        a.name,
        a.phone,
        a.gender,
        a.city,
        a.state,
        a.submittedAt
      FROM certificates c
      INNER JOIN applications a ON c.applicationId = a.applicationId
    `;
    const params = [];

    if (status) {
      query += ' WHERE c.status = ?';
      params.push(status);
    }

    query += ' ORDER BY c.issuedOn DESC';

    const certificates = db.prepare(query).all(...params).map(c => ({
      ...c,
      id: c.certificateId,
      issuedAt: c.issuedOn
    }));

    return res.status(200).json({
      success: true,
      count: certificates.length,
      certificates
    });
  } catch (error) {
    next(error);
  }
}

// 9. GET /api/admin/certificates/:certificateId/revoke - Admin Revoke Certificate
function revokeCertificate(req, res, next) {
  try {
    const { certificateId } = req.params;

    const certificate = db.prepare('SELECT * FROM certificates WHERE certificateId = ?').get(certificateId);
    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: `Certificate not found for ID: ${certificateId}`
      });
    }

    // When a certificate is revoked, only the certificate status should change to Revoked.
    // The original application record should remain unchanged!
    db.prepare(`
      UPDATE certificates 
      SET status = 'Revoked' 
      WHERE certificateId = ?
    `).run(certificateId);

    return res.status(200).json({
      success: true,
      message: 'Certificate revoked successfully',
      certificateId,
      status: 'Revoked'
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  adminLogin,
  listApplications,
  approveApplication,
  rejectApplication,
  listCertificates,
  revokeCertificate
};
