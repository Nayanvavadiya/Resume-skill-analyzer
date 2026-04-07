const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmail = require("../utils/sendEmail");

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Generate 6-digit numeric OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes from now

    // Create user (unverified)
    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      otp,
      otpExpires,
      isVerified: false,
    });

    if (user) {
      // Send OTP via email
      const message = `Your verification code is: ${otp}. It will expire in 10 minutes.`;
      const html = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; background-color: #f9fafb; color: #111827; border-radius: 12px; max-width: 600px; margin: auto; border: 1px solid #e5e7eb;">
          <h1 style="color: #4f46e5; text-align: center; font-size: 24px; font-weight: 800; margin-bottom: 24px;">Verify Your Identity</h1>
          <p style="font-size: 16px; line-height: 1.6; margin-bottom: 24px;">Thank you for signing up for Resume Skill Analyzer. Please use the verification code below to complete your registration:</p>
          <div style="background-color: #ffffff; padding: 30px; border-radius: 12px; border: 2px dashed #4f46e5; text-align: center; margin-bottom: 24px;">
            <span style="font-size: 42px; font-weight: 900; letter-spacing: 12px; color: #4f46e5;">${otp}</span>
          </div>
          <p style="font-size: 14px; color: #6b7280; text-align: center;">This code is valid for <strong>10 minutes</strong>. If you did not request this, please ignore this email.</p>
          <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 32px 0;">
          <p style="font-size: 12px; color: #9ca3af; text-align: center;">&copy; 2026 Resume Skill Analyzer. All rights reserved.</p>
        </div>
      `;

      try {
        await sendEmail({
          email: user.email,
          subject: `${otp} is your verification code`,
          message,
          html,
        });

        res.status(201).json({
          message: "Registration successful. Please check your email for verification OTP.",
          email: user.email,
        });
      } catch (err) {
        console.error("Error sending verification email:", err);
        res.status(500).json({ message: "User registered but failed to send verification email" });
      }
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    console.error("Error in registerUser:", error);
    res.status(500).json({ message: "Server error during registration" });
  }
};

// @desc    Verify OTP
// @route   POST /api/auth/verify-otp
// @access  Public
const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Please provide email and OTP" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: "User is already verified" });
    }

    // Check if OTP matches and is not expired
    if (user.otp === otp && user.otpExpires > Date.now()) {
      user.isVerified = true;
      user.otp = undefined;
      user.otpExpires = undefined;
      await user.save();

      res.status(200).json({
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        message: "Email verified successfully.",
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: "Invalid or expired OTP" });
    }
  } catch (error) {
    console.error("Error in verifyOTP:", error);
    res.status(500).json({ message: "Server error during verification" });
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please provide email and password" });
    }

    // Check for user email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "Please Register First" });
    }

    if (user && (await bcrypt.compare(password, user.password))) {
      // Check if user is verified
      if (!user.isVerified) {
        return res.status(401).json({
          message: "Account not verified. Please verify your email first.",
          notVerified: true,
          email: user.email
        });
      }

      res.json({
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    console.error("Error in loginUser:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "fallback_secret", {
    expiresIn: "30d",
  });
};

module.exports = {
  registerUser,
  verifyOTP,
  loginUser,
};
