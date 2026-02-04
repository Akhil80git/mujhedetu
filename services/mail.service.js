const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // Tera Gmail
    pass: process.env.EMAIL_PASS, // Tera App Password
  },
});

exports.sendOTP = async (email, otp) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your Verification Code",
    text: `Your OTP is: ${otp}. Ye 5 minutes ke liye valid hai.`,
  };

  return transporter.sendMail(mailOptions);
};