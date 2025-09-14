// models/Student.js
import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  deptId: { type: String, required: true }, // e.g., IS, SS, CSD, CTUG
  class: { type: String, required: true },  // e.g., B.Sc
  year: { type: String, required: true },   // e.g., II
  githubHandle: { type: String, default: "" },
  codeforcesHandle: { type: String, default: "" },

  // Gamification / Persistent stats
  xp: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  level: { type: String, default: "Bronze" },
  badges: { type: [String], default: [] } // Array of badge names or ids

}, { timestamps: true });

// Prevent OverwriteModelError in development
export default mongoose.models.Student || mongoose.model("Student", StudentSchema);
