const User = require("../models/User");
const { sendOTP } = require("../services/mail.service");
const bcrypt = require("bcryptjs");

const otpStore = new Map(); // Temporarily storing OTPs

// --- REGISTER (Send OTP) ---
exports.register = async (req, res) => {
  try {
    const { email, name, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore.set(email, { otp, name, password, expires: Date.now() + 300000 });

    await sendOTP(email, otp);
    res.status(200).json({ message: "OTP sent to email" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- VERIFY & AUTO-LOGIN ---
exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const data = otpStore.get(email);

    if (!data || data.otp !== otp || data.expires < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const newUser = await User.create({ email, name: data.name, password: hashedPassword, provider: "local" });

    otpStore.delete(email);
    res.status(201).json({ message: "Verified", user: newUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- LOGIN ---
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, provider: "local" });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    res.status(200).json({ message: "Login success", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- FORGOT PASSWORD ---
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email, provider: "local" });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore.set(email, { otp, isReset: true, expires: Date.now() + 300000 });

    await sendOTP(email, otp);
    res.status(200).json({ message: "Reset OTP sent" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- RESET PASSWORD ---
exports.resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const data = otpStore.get(email);
    if (!data || data.otp !== otp) return res.status(400).json({ message: "Wrong OTP" });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.findOneAndUpdate({ email }, { password: hashedPassword });

    otpStore.delete(email);
    res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};