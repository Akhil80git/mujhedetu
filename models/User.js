const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  name: String,

  password: {
    type: String,
    default: null // google users ke liye null
  },

  googleId: {
    type: String,
    default: null
  },

  provider: {
    type: String,
    enum: ["google", "local"],
    required: true
  }
});

module.exports = mongoose.model("User", userSchema);
