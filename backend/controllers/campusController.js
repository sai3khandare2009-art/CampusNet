import Building from "../models/Building.js";

// Add a new building
export const createBuilding = async (req, res) => {
  try {
    const { name, code, floors, description } = req.body;

    if (!name || !code || !floors) {
      return res.status(400).json({
        success: false,
        message: "Name, code and floors are required"
      });
    }

    const building = await Building.create({
      name,
      code,
      floors,
      description
    });

    res.status(201).json({
      success: true,
      message: "Building created successfully",
      building
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.code === 11000
        ? "Building code already exists"
        : "Server error"
    });
  }
};

// Get all buildings
export const getBuildings = async (req, res) => {
  try {
    const buildings = await Building.find({ isActive: true });

    res.status(200).json({
      success: true,
      count: buildings.length,
      buildings
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch buildings"
    });
  }
};