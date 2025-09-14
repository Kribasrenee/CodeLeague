// routes/adminStats.js
import express from "express";
import Student from "../models/Student.js";
import Problem from "../models/Problem.js";

const router = express.Router();

/**
 * @route GET /api/admin/stats
 * @desc  Get dashboard stats
 */
router.get("/", async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalProblems = await Problem.countDocuments();

    // placeholders for now
    const activeCompetitions = 0; 
    const totalSubmissions = 0;

    res.json({
      totalStudents,
      totalProblems,
      activeCompetitions,
      totalSubmissions,
    });
  } catch (err) {
    console.error("Error fetching stats:", err);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

export default router;
