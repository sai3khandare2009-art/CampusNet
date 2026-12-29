import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    floor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Floor",
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    roomNumber: {
      type: String,
      required: true,
      trim: true
    },

    roomType: {
      type: String,
      enum: ["classroom", "lab", "office", "library", "other"],
      default: "other"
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

roomSchema.index(
  { floor: 1, roomNumber: 1 },
  { unique: true }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;