require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

/**
 * ✅ CORS CONFIGURATION
 * app.use(cors()) likhne se ab koi bhi website/domain 
 * aapki API ko bina kisi error ke access kar sakti hai.
 */
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

/**
 * ✅ ROUTES
 * Isme aapke saare endpoints (Register, Login, Google Auth, etc.) 
 * automatically import ho jayenge routes.js file se.
 */
app.use(require("./routes"));

/**
 * ✅ MONGODB CONNECTION
 * Make sure aapki .env file mein MONGO_URI sahi hai.
 */
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("-----------------------------------------");
    console.log("🚀 MongoDB Connected Successfully!");
    console.log("-----------------------------------------");
  })
  .catch(err => {
    console.error("❌ MongoDB Connection Error:", err.message);
  });

/**
 * ✅ START SERVER
 */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`📡 Backend is running on: http://localhost:${PORT}`);
  console.log(`✨ API is now ready for public use!`);
});