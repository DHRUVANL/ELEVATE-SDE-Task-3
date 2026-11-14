const { test, describe, before } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');
const seedDefaultAdmin = require('../src/utils/seedAdmin');

describe('CredVault Backend API Tests', () => {
  let adminToken = '';
  let testAppId = '';
  let testCertId = '';
  let rejectAppId = '';

  before(() => {
    seedDefaultAdmin();
  });

  describe('1. Admin Authentication (POST /api/admin/login)', () => {
    test('should reject login with invalid credentials (401)', async () => {
      const res = await request(app)
        .post('/api/admin/login')
        .send({ username: 'admin', password: 'wrongpassword' });

      assert.equal(res.status, 401);
      assert.equal(res.body.success, false);
      assert.match(res.body.message, /invalid username or password/i);
    });

    test('should reject login when required fields are missing (400)', async () => {
      const res = await request(app)
        .post('/api/admin/login')
        .send({ username: 'admin' });

      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
      assert.ok(res.body.errors.length > 0);
    });

    test('should successfully login default admin and return JWT token (200)', async () => {
      const res = await request(app)
        .post('/api/admin/login')
        .send({ username: 'admin', password: 'admin123' });

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(res.body.token);
      assert.equal(res.body.admin.username, 'admin');

      adminToken = res.body.token;
    });
  });

  describe('2. Request Certificate (POST /api/applications)', () => {
    test('should validate required fields before saving (400)', async () => {
      const res = await request(app)
        .post('/api/applications')
        .send({
          name: 'Jane Doe',
          phone: '', // missing
          gender: 'Female',
          city: 'Mumbai'
          // state missing
        });

      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
      assert.ok(res.body.errors);
    });

    test('should create application and return unique applicationId with Pending status (201)', async () => {
      const res = await request(app)
        .post('/api/applications')
        .send({
          name: 'Rajesh Sharma',
          phone: '9876543210',
          gender: 'Male',
          city: 'Bengaluru',
          state: 'Karnataka'
        });

      assert.equal(res.status, 201);
      assert.equal(res.body.success, true);
      assert.ok(res.body.applicationId);
      assert.equal(res.body.status, 'Pending');
      assert.match(res.body.applicationId, /^APP-/);

      testAppId = res.body.applicationId;
    });

    test('should create second application for rejection testing (201)', async () => {
      const res = await request(app)
        .post('/api/applications')
        .send({
          name: 'Ananya Verma',
          phone: '9123456780',
          gender: 'Female',
          city: 'Pune',
          state: 'Maharashtra'
        });

      assert.equal(res.status, 201);
      assert.equal(res.body.status, 'Pending');
      rejectAppId = res.body.applicationId;
    });
  });

  describe('3. Track Application (GET /api/applications/track/:applicationId)', () => {
    test('should track existing application status (200)', async () => {
      const res = await request(app)
        .get(`/api/applications/track/${testAppId}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.applicationId, testAppId);
      assert.equal(res.body.name, 'Rajesh Sharma');
      assert.equal(res.body.status, 'Pending');
      assert.ok(res.body.submittedAt);
    });

    test('should return 404 for unknown applicationId', async () => {
      const res = await request(app)
        .get('/api/applications/track/APP-DOES-NOT-EXIST');

      assert.equal(res.status, 404);
      assert.equal(res.body.success, false);
    });
  });

  describe('4. Admin List Applications (GET /api/admin/applications)', () => {
    test('should block unauthorized access without token (401)', async () => {
      const res = await request(app).get('/api/admin/applications');
      assert.equal(res.status, 401);
    });

    test('should return list of all applications for authenticated admin (200)', async () => {
      const res = await request(app)
        .get('/api/admin/applications')
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(Array.isArray(res.body.applications));
      assert.ok(res.body.count >= 2);
    });
  });

  describe('5. Admin Approve Application (PATCH /api/admin/applications/:applicationId/approve)', () => {
    test('should block unauthorized approval without token (401)', async () => {
      const res = await request(app)
        .patch(`/api/admin/applications/${testAppId}/approve`);
      assert.equal(res.status, 401);
    });

    test('should approve application and generate certificateId (200)', async () => {
      const res = await request(app)
        .patch(`/api/admin/applications/${testAppId}/approve`)
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.status, 'Approved');
      assert.ok(res.body.certificateId);
      assert.match(res.body.certificateId, /^CERT-/);

      testCertId = res.body.certificateId;
    });

    test('tracking application now reflects Approved status and certificateId', async () => {
      const res = await request(app)
        .get(`/api/applications/track/${testAppId}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.status, 'Approved');
      assert.equal(res.body.certificateId, testCertId);
      assert.equal(res.body.certificateStatus, 'Valid');
    });
  });

  describe('6. Public Verify Certificate (GET /api/certificates/verify/:certificateId)', () => {
    test('should verify valid certificate (200)', async () => {
      const res = await request(app)
        .get(`/api/certificates/verify/${testCertId}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.certificateId, testCertId);
      assert.equal(res.body.name, 'Rajesh Sharma');
      assert.equal(res.body.phone, '9876543210');
      assert.equal(res.body.status, 'Valid');
      assert.ok(res.body.issuedOn);
    });

    test('should return 404 for non-existent certificateId', async () => {
      const res = await request(app)
        .get('/api/certificates/verify/CERT-NON-EXISTENT');

      assert.equal(res.status, 404);
      assert.equal(res.body.success, false);
    });
  });

  describe('7. Admin List Certificates (GET /api/admin/certificates)', () => {
    test('should block unauthorized certificate list without token (401)', async () => {
      const res = await request(app).get('/api/admin/certificates');
      assert.equal(res.status, 401);
    });

    test('should list issued certificates for authenticated admin (200)', async () => {
      const res = await request(app)
        .get('/api/admin/certificates')
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(Array.isArray(res.body.certificates));
      assert.ok(res.body.certificates.some(c => c.certificateId === testCertId));
    });
  });

  describe('8. Admin Revoke Certificate (GET /api/admin/certificates/:certificateId/revoke)', () => {
    test('should block unauthorized revoke without token (401)', async () => {
      const res = await request(app)
        .get(`/api/admin/certificates/${testCertId}/revoke`);
      assert.equal(res.status, 401);
    });

    test('should revoke certificate and update certificate status to Revoked (200)', async () => {
      const res = await request(app)
        .get(`/api/admin/certificates/${testCertId}/revoke`)
        .set('Authorization', `Bearer ${adminToken}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.certificateId, testCertId);
      assert.equal(res.body.status, 'Revoked');
    });

    test('SRS Requirement: Original application record remains unchanged (Approved) when certificate is revoked', async () => {
      const res = await request(app)
        .get(`/api/applications/track/${testAppId}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.status, 'Approved'); // Application status remains Approved!
      assert.equal(res.body.certificateStatus, 'Revoked');
    });

    test('Public certificate verification now reflects Revoked status', async () => {
      const res = await request(app)
        .get(`/api/certificates/verify/${testCertId}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.certificateId, testCertId);
      assert.equal(res.body.status, 'Revoked');
    });
  });

  describe('9. Admin Reject Application (PATCH /api/admin/applications/:applicationId/reject)', () => {
    test('should block unauthorized rejection without token (401)', async () => {
      const res = await request(app)
        .patch(`/api/admin/applications/${rejectAppId}/reject`);
      assert.equal(res.status, 401);
    });

    test('should reject application with optional reason (200)', async () => {
      const res = await request(app)
        .patch(`/api/admin/applications/${rejectAppId}/reject`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ reason: 'Incomplete residency documents' });

      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.status, 'Rejected');
      assert.equal(res.body.reason, 'Incomplete residency documents');
    });

    test('tracking rejected application reflects Rejected status and reason', async () => {
      const res = await request(app)
        .get(`/api/applications/track/${rejectAppId}`);

      assert.equal(res.status, 200);
      assert.equal(res.body.status, 'Rejected');
      assert.equal(res.body.rejectionReason, 'Incomplete residency documents');
    });
  });
});
