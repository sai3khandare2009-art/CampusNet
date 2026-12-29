import Room from "../models/Room.js";
import Floor from "../models/Floor.js";

// Admin: Create a room
export const createRoom = async (req, res) => {
  try {
    const {
      floorId,
      name,
      roomNumber,
      roomType,
      description
    } = req.body;

    if (!floorId || !name?.trim() || !roomNumber?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Floor ID, room name and room number are required"
      });
    }

    const floor = await Floor.findOne({
      _id: floorId,
      isActive: true
    });

    if (!floor) {
      return res.status(404).json({
        success: false,
        message: "Floor not found"
      });
    }

    const room = await Room.create({
      floor: floorId,
      name: name.trim(),
      roomNumber: roomNumber.trim(),
      roomType,
      description
    });

    return res.status(201).json({
      success: true,
      message: "Room created successfully",
      room
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This room number already exists on this floor"
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid floor ID"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create room"
    });
  }
};


// Authenticated users: Get rooms by floor
export const getRoomsByFloor = async (req, res) => {
  try {
    const { floorId } = req.params;

    const floor = await Floor.findOne({
      _id: floorId,
      isActive: true
    });

    if (!floor) {
      return res.status(404).json({
        success: false,
        message: "Floor not found"
      });
    }

    const rooms = await Room.find({
      floor: floorId,
      isActive: true
    }).sort({ roomNumber: 1 });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms
    });

  } catch (error) {
    return res.status(error.name === "CastError" ? 400 : 500).json({
      success: false,
      message: error.name === "CastError"
        ? "Invalid floor ID"
        : "Unable to fetch rooms"
    });
  }
};