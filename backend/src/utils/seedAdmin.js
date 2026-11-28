const bcrypt = require('bcryptjs');
const db = require('../config/db');

function seedDefaultAdmin() {
  const username = process.env.DEFAULT_ADMIN_USERNAME || 'admin';
  const password = process.env.DEFAULT_ADMIN_PASSWORD || 'admin123';

  const existing = db.prepare('SELECT id, username FROM admins WHERE username = ?').get(username);
  if (!existing) {
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(password, salt);
    const createdAt = new Date().toISOString();

    db.prepare(`
      INSERT INTO admins (username, password, createdAt)
      VALUES (?, ?, ?)
    `).run(username, hashedPassword, createdAt);

    console.log(`[Seed] Default admin created successfully: "${username}"`);
  }
}

module.exports = seedDefaultAdmin;
