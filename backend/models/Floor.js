import mongoose from "mongoose";

const floorSchema = new mongoose.Schema(
  {
    building: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Building",
      required: true
    },

    floorNumber: {
      type: Number,
      required: true,
      min: 0
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

// Prevent duplicate floor numbers in the same building
floorSchema.index(
  { building: 1, floorNumber: 1 },
  { unique: true }
);

const Floor = mongoose.model("Floor", floorSchema);

export default Floor;