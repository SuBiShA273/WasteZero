// controllers/reset.controller.js
const bcrypt = require("bcryptjs");
const nodemailer = require("nodemailer");
const User = require('../models/user.model');
const dotenv = require('dotenv')
dotenv.config();

// Nodemailer setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

//  1. Send OTP
const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    user.otp = otp;
    user.otpExpires = Date.now() + 5 * 60 * 1000; // 5 min expiry
    await user.save();

    await transporter.sendMail({
      from: `"WasteZero Support" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "🔐 WasteZero - Your Password Reset OTP",
      html: `
        <div style="font-family: Arial, sans-serif; background: #f9fafb; padding: 30px; text-align: center;">
          <div style="max-width: 500px; margin: auto; background: #ffffff; border-radius: 12px; padding: 30px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
            
            <!-- Logo -->
            <div style="margin-bottom: 20px;">
              <div style="font-size: 50px;">♻️</div>
              <h2 style="margin: 10px 0; color: #2f855a; font-size: 24px; font-weight: bold;">WasteZero</h2>
            </div>


            <!-- Title -->
            <h3 style="color: #111827; font-size: 20px; margin-bottom: 10px;">Password Reset Request</h3>
            <p style="color: #374151; font-size: 14px; margin-bottom: 25px;">
              We received a request to reset your WasteZero account password. 
              Please use the OTP below to continue. It is valid for the next <b>5 minutes</b>.
            </p>

            <!-- OTP Box -->
            <div style="background: #ecfdf5; color: #065f46; font-size: 24px; font-weight: bold; padding: 15px; border-radius: 8px; letter-spacing: 6px; margin-bottom: 25px;">
              ${otp}
            </div>

            <!-- Instructions -->
            <p style="color: #374151; font-size: 14px; margin-bottom: 20px;">
              If you didn’t request this, you can safely ignore this email. 
              Your account remains secure.
            </p>

            <!-- Footer -->
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 25px 0;" />
            <p style="font-size: 12px; color: #6b7280;">
              ♻️ Thank you for being part of the <b>WasteZero</b> movement. Together, we’re making cities greener and cleaner.
            </p>
          </div>
        </div>
      `
    });

    res.json({ message: "OTP sent to email" });
  } catch (err) {
    res.status(500).json({ error: err.message });
    console.log(err);
  }
};



//  2. Verify OTP
const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });

    if (!user || user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    res.json({ message: "OTP verified" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

//  3. Reset Password
const resetPassword = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ message: "User not found" });

    // Set the password directly - let the user model's pre-save middleware handle hashing
    user.password = password;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  sendOtp,
  verifyOtp,
  resetPassword
};
