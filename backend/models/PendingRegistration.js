
import mongoose from "mongoose";

const pendingRegistrationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true
    },

    passwordHash: {
      type: String,
      required: true
    },

    otpHash: {
      type: String,
      required: true
    },

    otpExpiresAt: {
      type: Date,
      required: true
    },

    attempts: {
      type: Number,
      default: 0
    },

    lastOtpSentAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);


// Automatically remove abandoned registrations after 24 hours.
pendingRegistrationSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 86400 }
);

const PendingRegistration = mongoose.model(
  "PendingRegistration",
  pendingRegistrationSchema
);

export default PendingRegistration;
