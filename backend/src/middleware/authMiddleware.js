const jwt = require('jsonwebtoken');

function requireAdminAuth(req, res, next) {
  try {
    const authHeader = req.headers['authorization'] || req.headers['x-access-token'];
    
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No authentication token provided.'
      });
    }

    let token = authHeader;
    if (authHeader.startsWith('Bearer ')) {
      token = authHeader.slice(7).trim();
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Invalid token format.'
      });
    }

    const secret = process.env.JWT_SECRET || 'credvault_super_secret_jwt_key_2026_elevate';
    const decoded = jwt.verify(token, secret);
    req.admin = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Invalid or expired token.'
    });
  }
}

module.exports = {
  requireAdminAuth
};
