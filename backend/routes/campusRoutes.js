import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  createBuilding,
  getBuildings
} from "../controllers/campusController.js";

import {
  createFloor,
  getFloorsByBuilding
} from "../controllers/floorController.js";

const router = express.Router();

// Building routes
router.get("/buildings", authMiddleware, getBuildings);

router.post(
  "/buildings",
  authMiddleware,
  adminMiddleware,
  createBuilding
);

// Floor routes
router.get(
  "/buildings/:buildingId/floors",
  authMiddleware,
  getFloorsByBuilding
);

router.post(
  "/floors",
  authMiddleware,
  adminMiddleware,
  createFloor
);

export default router;