
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import PendingRegistration from "../models/PendingRegistration.js";
import jwt from "jsonwebtoken";
import { randomInt, createHash, timingSafeEqual } from "crypto";
import { sendOTPEmail } from "../utils/sendEmail.js";

// Hash OTP before storing it in MongoDB.
const hashOTP = (email, otp) => {
  return createHash("sha256")
    .update(`${email}:${otp}:${process.env.JWT_SECRET}`)
    .digest();
};

// Generate and send a six-digit OTP.
const generateAndSendOTP = async (pending) => {
  const otp = randomInt(100000, 1000000).toString();

  pending.otpHash = hashOTP(pending.email, otp).toString("hex");
  pending.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
  pending.attempts = 0;
  pending.lastOtpSentAt = new Date();

  await pending.save();
  await sendOTPEmail(pending.email, otp);
};

// STEP 1: Student registration
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered"
      });
    }

    const existingPending = await PendingRegistration.findOne({
      email: normalizedEmail
    });

    if (existingPending) {
      return res.status(409).json({
        success: false,
        message: "Verification already pending. Please request a new OTP."
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const pending = await PendingRegistration.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      otpHash: "temporary",
      otpExpiresAt: new Date(Date.now() + 5 * 60 * 1000)
    });

    try {
      await generateAndSendOTP(pending);
    } catch (emailError) {
      await PendingRegistration.deleteOne({ _id: pending._id });
      throw emailError;
    }

    return res.status(200).json({
      success: true,
      message: "OTP sent to your email. Please verify your account."
    });

  } catch (error) {
    console.error("Registration error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to start registration. Please try again."
    });
  }
};


// STEP 2: Verify email OTP
export const verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required"
      });
    }

    if (!/^\d{6}$/.test(otp)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid six-digit OTP"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const pending = await PendingRegistration.findOne({
      email: normalizedEmail
    });

    if (!pending) {
      return res.status(404).json({
        success: false,
        message: "Registration not found. Please register again."
      });
    }

    if (pending.otpExpiresAt.getTime() <= Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP expired. Please request a new OTP."
      });
    }

    if (pending.attempts >= 5) {
      return res.status(429).json({
        success: false,
        message: "Too many incorrect attempts. Please request a new OTP."
      });
    }

    const submittedHash = hashOTP(normalizedEmail, otp);
    const storedHash = Buffer.from(pending.otpHash, "hex");

    const isValid =
      storedHash.length === submittedHash.length &&
      timingSafeEqual(storedHash, submittedHash);

    if (!isValid) {
      pending.attempts += 1;
      await pending.save();

      return res.status(400).json({
        success: false,
        message: "Incorrect OTP"
      });
    }

    const user = await User.create({
      name: pending.name,
      email: pending.email,
      passwordHash: pending.passwordHash,
      role: "student"
    });

    await PendingRegistration.deleteOne({
      _id: pending._id
    });

    return res.status(201).json({
      success: true,
      message: "Email verified! Your account has been created.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("OTP verification error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Verification failed. Please try again."
    });
  }
};


// STEP 3: Resend OTP
export const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required"
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const pending = await PendingRegistration.findOne({
      email: normalizedEmail
    });

    if (!pending) {
      return res.status(404).json({
        success: false,
        message: "Registration not found. Please register again."
      });
    }

    const elapsed = Date.now() - pending.lastOtpSentAt.getTime();

    if (elapsed < 60 * 1000) {
      return res.status(429).json({
        success: false,
        message: "Please wait 60 seconds before requesting another OTP."
      });
    }

    await generateAndSendOTP(pending);

    return res.status(200).json({
      success: true,
      message: "A new OTP has been sent to your email."
    });

  } catch (error) {
    console.error("Resend OTP error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to resend OTP. Please try again."
    });
  }
};


// EXISTING LOGIN: Preserved
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      {
        userId: user._id.toString(),
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h"
      }
    );

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
