import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

import runRoutes from "./routes/runCode.js";
import submissionRoutes from "./routes/submission.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

// Routes
// ⚡ Fix: use "/api" prefix so frontend fetch matches
app.use("/api/run", runRoutes);        // run-code route is now /api/run/run-code
app.use("/api/submissions", submissionRoutes);

// Default route for testing server
app.get("/", (req, res) => res.send("Server is running"));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
