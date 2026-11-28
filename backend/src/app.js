const express = require('express');
const cors = require('cors');
const applicationRoutes = require('./routes/applicationRoutes');
const certificateRoutes = require('./routes/certificateRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { notFoundHandler, globalErrorHandler } = require('./middleware/errorHandler');

const app = express();

// Pretty-print JSON responses
app.set('json spaces', 2);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health / Info check
const path = require('path');
const fs = require('fs');
const frontendDist = path.resolve(__dirname, '../../frontend/dist');

const apiInfoHandler = (req, res) => {
  res.status(200).json({
    name: 'CredVault Full Stack API',
    description: 'Certificate Issuing & Verification Platform Backend',
    version: '1.0.0',
    status: 'online',
    endpoints: {
      requestCertificate: 'POST /api/applications',
      trackApplication: 'GET /api/applications/track/:applicationId',
      verifyCertificate: 'GET /api/certificates/verify/:certificateId',
      adminLogin: 'POST /api/admin/login',
      adminListApplications: 'GET /api/admin/applications',
      adminApproveApplication: 'PATCH /api/admin/applications/:applicationId/approve',
      adminRejectApplication: 'PATCH /api/admin/applications/:applicationId/reject',
      adminListCertificates: 'GET /api/admin/certificates',
      adminRevokeCertificate: 'GET /api/admin/certificates/:certificateId/revoke'
    }
  });
};

app.get('/api', apiInfoHandler);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// Mount Routes
app.use('/api/applications', applicationRoutes);
app.use('/api/certificates', certificateRoutes);
app.use('/api/admin', adminRoutes);

// Serve Frontend Static Assets in Production
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));
  app.use((req, res, next) => {
    if (!req.path.startsWith('/api')) {
      return res.sendFile(path.join(frontendDist, 'index.html'));
    }
    next();
  });
} else {
  app.get('/', apiInfoHandler);
}

// Error Handling
app.use(notFoundHandler);
app.use(globalErrorHandler);

module.exports = app;
