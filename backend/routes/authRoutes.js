
import express from "express";
import { registerUser } from "../controllers/authController.js";

const router = express.Router();

// Student registration
router.post("/register", registerUser);

export default router;
