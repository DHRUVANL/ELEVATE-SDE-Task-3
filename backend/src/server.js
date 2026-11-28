const dotenv = require('dotenv');
dotenv.config();

const app = require('./app');
const seedDefaultAdmin = require('./utils/seedAdmin');

// Ensure default admin user is seeded on startup
seedDefaultAdmin();

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` CredVault Backend Server is running on port ${PORT}`);
  console.log(` Environment : ${process.env.NODE_ENV || 'development'}`);
  console.log(` Base URL    : http://localhost:${PORT}`);
  console.log(` API Docs    : http://localhost:${PORT}/`);
  console.log(`=======================================================`);
});

module.exports = server;
