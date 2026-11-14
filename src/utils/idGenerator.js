const crypto = require('crypto');

function generateApplicationId() {
  const year = new Date().getFullYear();
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `APP-${year}-${randomPart}`;
}

function generateCertificateId() {
  const year = new Date().getFullYear();
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `CERT-${year}-${randomPart}`;
}

module.exports = {
  generateApplicationId,
  generateCertificateId
};
