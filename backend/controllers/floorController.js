import Floor from "../models/Floor.js";
import Building from "../models/Building.js";

// Create a floor
export const createFloor = async (req, res) => {
  try {
    const { buildingId, floorNumber, name, description } = req.body;

    if (
      !buildingId ||
      floorNumber === undefined ||
      !name?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Building ID, floor number and name are required"
      });
    }

    if (!Number.isInteger(floorNumber) || floorNumber < 0) {
      return res.status(400).json({
        success: false,
        message: "Floor number must be a non-negative integer"
      });
    }

    const building = await Building.findOne({
      _id: buildingId,
      isActive: true
    });

    if (!building) {
      return res.status(404).json({
        success: false,
        message: "Building not found"
      });
    }

    const floor = await Floor.create({
      building: buildingId,
      floorNumber,
      name: name.trim(),
      description
    });

    return res.status(201).json({
      success: true,
      message: "Floor created successfully",
      floor
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This floor number already exists in this building"
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid building ID"
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create floor"
    });
  }
};

// Get floors of a building
export const getFloorsByBuilding = async (req, res) => {
  try {
    const { buildingId } = req.params;

    const building = await Building.findOne({
      _id: buildingId,
      isActive: true
    });

    if (!building) {
      return res.status(404).json({
        success: false,
        message: "Building not found"
      });
    }

    const floors = await Floor.find({
      building: buildingId,
      isActive: true
    }).sort({ floorNumber: 1 });

    return res.status(200).json({
      success: true,
      count: floors.length,
      floors
    });
  } catch (error) {
    return res.status(error.name === "CastError" ? 400 : 500).json({
      success: false,
      message: error.name === "CastError"
        ? "Invalid building ID"
        : "Unable to fetch floors"
    });
  }
};