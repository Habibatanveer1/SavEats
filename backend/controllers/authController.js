const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const Otp = require("../models/otpModel");
const nodemailer = require("nodemailer");

// -------------------- Nodemailer Setup --------------------
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// -------------------- Helper: Send OTP Email --------------------
const sendOtpEmail = async (email, otp, subject = "Your OTP Code") => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject,
    text: `Your OTP code is ${otp}. It will expire in 5 minutes.`,
  };
  await transporter.sendMail(mailOptions);
};

// -------------------- Registration (Vendor & Customer) --------------------
const registerUser = (req, res, role) => {
  const { name, email, password, phone_number } = req.body;
  if (!name || !email || !password || !phone_number)
    return res.status(400).json({ error: "All fields are required" });

  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) return res.status(500).json({ error: "Password hashing failed" });

    User.create(name, email, hashedPassword, role, phone_number, (err, result) => {
      if (err) return res.status(500).json({ error: "Database error" });

      const userId = result.insertId;
      const otp = Math.floor(100000 + Math.random() * 900000).toString();

      Otp.create(userId, otp, "signup", function (err) {
        if (err) return res.status(500).json({ error: "OTP generation failed" });

        sendOtpEmail(email, otp)
          .then(() => res.status(200).json({ message: "OTP sent successfully", user_id: userId }))
          .catch((e) => {
            console.error("Send OTP Email Error:", e);
            res.status(500).json({ error: "Failed to send OTP email" });
          });
      });
    });
  });
};

exports.registerVendor = (req, res) => registerUser(req, res, "vendor");
exports.registerCustomer = (req, res) => registerUser(req, res, "customer");

// -------------------- Verify OTP --------------------
exports.verifyOtp = (req, res) => {
  const { user_id, otp } = req.body;
  if (!user_id || !otp) return res.status(400).json({ error: "User ID and OTP required" });

  Otp.verify(user_id, otp, "signup", (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (!results || results.length === 0) return res.status(400).json({ error: "Invalid or expired OTP" });

    const otpRow = results[0];

    Otp.markVerified(otpRow.otp_id, (err) => {
      if (err) return res.status(500).json({ error: "Could not mark OTP verified" });

      User.markVerified(user_id, (err) => {
        if (err) return res.status(500).json({ error: "User verification failed" });
        res.json({ message: "OTP verified successfully" });
      });
    });
  });
};

// -------------------- Resend OTP --------------------
exports.resendOtp = (req, res) => {
  const { email } = req.body;

  User.findByEmail(email, (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (!results.length) return res.status(404).json({ error: "User not found" });

    const user = results[0];
    if (user.is_verified) return res.status(400).json({ error: "User already verified" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    Otp.resendOtp(user.id, otp, "signup", function (err) {
      if (err) return res.status(500).json({ error: "Could not resend OTP" });

      sendOtpEmail(email, otp)
        .then(() => res.json({ message: "OTP resent successfully", user_id: user.id }))
        .catch((e) => {
          console.error("Send OTP Email Error:", e);
          res.status(500).json({ error: "Failed to send OTP email" });
        });
    });
  });
};

// -------------------- Forgot Password --------------------
exports.forgotPassword = (req, res) => {
  const { email } = req.body;

  User.findByEmail(email, (err, results) => {
    if (err || !results.length) return res.status(404).json({ error: "User not found" });

    const user = results[0];
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    Otp.create(user.id, otp, "reset", function (err) {
      if (err) return res.status(500).json({ error: "Failed to save OTP" });

      sendOtpEmail(email, otp, "Password Reset OTP")
        .then(() => res.json({ message: "Password reset OTP sent successfully", user_id: user.id }))
        .catch((e) => {
          console.error("Send OTP Email Error:", e);
          res.status(500).json({ error: "Failed to send OTP email" });
        });
    });
  });
};

// -------------------- Verify Reset OTP --------------------
exports.verifyResetOtp = (req, res) => {
  const { user_id, otp } = req.body;

  Otp.verify(user_id, otp, "reset", (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (!results || results.length === 0) return res.status(400).json({ error: "Invalid or expired OTP" });

    const otpRow = results[0];

    Otp.markVerified(otpRow.otp_id, (err) => {
      if (err) return res.status(500).json({ error: "Could not mark OTP verified" });
      res.json({ message: "OTP verified successfully, proceed to reset password" });
    });
  });
};

// -------------------- Reset Password --------------------
exports.resetPassword = (req, res) => {
  const { user_id, new_password } = req.body;
  if (!new_password) return res.status(400).json({ error: "New password required" });

  bcrypt.hash(new_password, 10, (err, hashedPassword) => {
    if (err) return res.status(500).json({ error: "Hashing failed" });

    User.updatePassword(user_id, hashedPassword, (err) => {
      if (err) return res.status(500).json({ error: "Password update failed" });
      res.json({ message: "Password reset successfully" });
    });
  });
};

// -------------------- Login --------------------
exports.login = (req, res) => {
  const { email, password } = req.body;

  User.findByEmail(email, (err, results) => {
    if (err || !results.length) return res.status(401).json({ error: "Invalid credentials" });

    const user = results[0];

    if (user.is_verified === 0) return res.status(403).json({ error: "Please verify your OTP first" });

    bcrypt.compare(password, user.password, (err, match) => {
      if (err || !match) return res.status(401).json({ error: "Invalid credentials" });

      const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });

      // Return user id along with role
      res.json({ message: "Login successful", role: user.role, id: user.id, token });
    });
  });
};
