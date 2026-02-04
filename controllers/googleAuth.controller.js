const admin = require("../services/firebase.service");
const User = require("../models/User");

exports.googleLogin = async (req, res) => {
  try {
    // 🔴 VERY IMPORTANT
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        message: "Token missing from request"
      });
    }

    // 🔥 Verify Firebase token
    const decoded = await admin.auth().verifyIdToken(token);

    const email = decoded.email;
    const name = decoded.name || "";
    const googleId = decoded.uid;

    if (!email || !googleId) {
      return res.status(400).json({
        message: "Invalid token data"
      });
    }

    // 🔍 find or create
    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        email,
        name,
        googleId,
        provider: "google"
      });
    }

    return res.status(200).json({
      message: "User saved in MongoDB",
      user
    });

  } catch (err) {
    console.error("GOOGLE LOGIN ERROR:", err.message);

    return res.status(400).json({
      message: "Invalid Firebase token",
      error: err.message
    });
  }
};
