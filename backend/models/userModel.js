const db = require("../config/db");

const User = {
  // Create new user
  create: (name, email, password, role, phone_number, callback) => {
    const sql = `
      INSERT INTO users (name, email, password, role, phone_number, status, created_at, is_verified)
      VALUES (?, ?, ?, ?, ?, 'active', NOW(), 0)
    `;
    db.query(sql, [name, email, password, role, phone_number], callback);
  },

  // Find user by email
  findByEmail: (email, callback) => {
    const sql = "SELECT * FROM users WHERE email = ?";
    db.query(sql, [email], callback);
  },

  // Mark user as verified (after successful OTP)
  markVerified: (userId, callback) => {
    const sql = "UPDATE users SET is_verified = 1 WHERE id = ?";
    db.query(sql, [userId], callback);
  },

  // ✅ Update user password
  updatePassword: (userId, newPassword, callback) => {
    const sql = "UPDATE users SET password = ? WHERE id = ?";
    db.query(sql, [newPassword, userId], callback);
  },
};

module.exports = User;
