
import express from "express";
import cors from "cors";
import "dotenv/config";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use("/api/users", userRoutes);

// Read JSON request bodies
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.use("/api/admin", adminRoutes);

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CampusNet backend is running!"
  });
});

export default app;
