const express = require("express");
const router = express.Router();

// Dono controllers ko import karna zaroori hai
const googleAuthController = require("./controllers/googleAuth.controller");
const emailAuthController = require("./controllers/emailAuth.controller");

// ✅ Google Auth Route
router.post("/google-login", googleAuthController.googleLogin);

// ✅ Email Auth Routes (Nodemailer/OTP)
router.post("/register", emailAuthController.register);
router.post("/verify-otp", emailAuthController.verifyOTP);
router.post("/login", emailAuthController.login);

// ✅ Password Reset Routes
router.post("/forgot-password", emailAuthController.forgotPassword);
router.post("/reset-password", emailAuthController.resetPassword);

module.exports = router;