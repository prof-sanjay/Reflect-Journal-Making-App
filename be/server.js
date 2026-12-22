// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db/connection.js";

// ROUTES
import userRoutes from "./routes/userRoutes.js";
import goalRoutes from "./routes/goalRoutes.js";
import wellnessRoutes from "./routes/wellnessRoutes.js";
import reflectionRoutes from "./routes/reflectionRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import therapistRoutes from "./routes/therapistRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";

dotenv.config();
connectDB();

const app = express();

// --------- MIDDLEWARES ---------
app.use(express.json());

const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5176",
  "http://localhost:5177",
  "http://localhost:5198",
].filter(Boolean);

app.use(cors({ origin: allowedOrigins, credentials: true }));

// Debug logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// --------- API ROUTES ---------
app.use("/api/users", userRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/wellness", wellnessRoutes);
app.use("/api/reflections", reflectionRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/therapist", therapistRoutes);
app.use("/api/bookings", bookingRoutes);

// --------- 404 HANDLER ---------
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// --------- START SERVER ---------
const PORT = process.env.PORT || 5003;

app.listen(PORT, () => {
  console.log(`🚀 Backend API running on http://localhost:${PORT}`);
});
