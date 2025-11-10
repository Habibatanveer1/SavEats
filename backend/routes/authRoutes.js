const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Vendor registration with OTP
router.post("/vendor/register", authController.registerVendor);

// Customer registration with OTP
router.post("/customer/register", authController.registerCustomer);

// OTP verification (shared for both vendor & customer)
router.post("/verify-otp", authController.verifyOtp);

// Resend OTP (shared for both vendor & customer)
router.post("/resend-otp", authController.resendOtp);

// Login route
router.post("/login", authController.login);
// Forgot Password Flow
router.post("/forgot-password", authController.forgotPassword);
router.post("/verify-reset-otp", authController.verifyResetOtp);
router.post("/reset-password", authController.resetPassword);


module.exports = router;
