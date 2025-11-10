const db = require("../config/db");

// Helper to add minutes to a date
const addMinutes = (date, minutes) => new Date(date.getTime() + minutes * 60000);

const Otp = {
  // Create new OTP
  create: (userId, otpCode, otpType, callback) => {
    const now = new Date();
    const expiresAt = addMinutes(now, 5); // expire after 5 minutes

    // Format date as YYYY-MM-DD HH:MM:SS for MySQL
    const formatDate = (date) =>
      date.getFullYear() +
      "-" +
      String(date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(date.getDate()).padStart(2, "0") +
      " " +
      String(date.getHours()).padStart(2, "0") +
      ":" +
      String(date.getMinutes()).padStart(2, "0") +
      ":" +
      String(date.getSeconds()).padStart(2, "0");

    const expires = formatDate(expiresAt);

    const query = `
      INSERT INTO otp_verifications (user_id, otp_code, expires_at, otp_type, is_verified)
      VALUES (?, ?, ?, ?, 0)
    `;

    db.query(query, [userId, otpCode, expires, otpType], callback);
  },

  // Verify OTP
  verify: (userId, otpCode, otpType, callback) => {
    const query = `
      SELECT * FROM otp_verifications
      WHERE user_id = ? 
        AND otp_code = ? 
        AND otp_type = ? 
        AND is_verified = 0
      ORDER BY created_at DESC 
      LIMIT 1
    `;

    db.query(query, [userId, otpCode, otpType], (err, results) => {
      if (err) return callback(err);
      if (results.length === 0) return callback(null, []);

      const otp = results[0];
      const now = new Date();
      const expiresAt = new Date(otp.expires_at);

      // Check if expired
      if (expiresAt < now) return callback(null, []); // expired

      callback(null, results);
    });
  },

  // Mark OTP as verified
  markVerified: (otpId, callback) => {
    const query = `UPDATE otp_verifications SET is_verified = 1 WHERE otp_id = ?`;
    db.query(query, [otpId], callback);
  },

  // Resend OTP (insert new record)
  resendOtp: (userId, otpCode, otpType, callback) => {
    const now = new Date();
    const expiresAt = addMinutes(now, 5);
    const formatDate = (date) =>
      date.getFullYear() +
      "-" +
      String(date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(date.getDate()).padStart(2, "0") +
      " " +
      String(date.getHours()).padStart(2, "0") +
      ":" +
      String(date.getMinutes()).padStart(2, "0") +
      ":" +
      String(date.getSeconds()).padStart(2, "0");

    const expires = formatDate(expiresAt);

    const query = `
      INSERT INTO otp_verifications (user_id, otp_code, expires_at, otp_type, is_verified)
      VALUES (?, ?, ?, ?, 0)
    `;
    db.query(query, [userId, otpCode, expires, otpType], callback);
  },
};

module.exports = Otp;
