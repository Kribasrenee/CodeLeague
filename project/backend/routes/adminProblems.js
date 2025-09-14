// routes/adminProblems.js
import express from "express";
import Problem from "../models/Problem.js";

const router = express.Router();

// ✅ Add a new problem
router.post("/", async (req, res) => {
  try {
    const { title, description, deptId, program, year, difficulty, points, time_limit, language, testCases, starterCode } = req.body;

    // Validate required fields
    if (!title || !description || !deptId || !program || !year) {
      return res.status(400).json({ error: "Title, description, deptId, program, and year are required" });
    }

    const problem = new Problem({
      title,
      description,
      deptId,
      program,
      year,
      difficulty,
      points,
      time_limit,
      language,
      testCases,
      starterCode,
    });

    await problem.save();
    res.status(201).json({ message: "Problem added successfully", problem });
  } catch (err) {
    console.error("Error adding problem:", err);
    res.status(400).json({ error: err.message || "Failed to add problem" });
  }
});

// ✅ Get all problems (Admin)
router.get("/", async (req, res) => {
  try {
    const problems = await Problem.find().sort({ createdAt: -1 });
    res.json(problems);
  } catch (err) {
    console.error("Error fetching problems:", err);
    res.status(500).json({ error: "Failed to fetch problems" });
  }
});

// ✅ Get problems for students (filter by deptId + program + year + difficulty)
router.get("/student", async (req, res) => {
  try {
    const { deptId, program, year, difficulty } = req.query;
    const query = {};

    if (deptId) query.deptId = deptId;
    if (program) query.program = program;
    if (year) query.year = year;
    if (difficulty && difficulty !== "all") query.difficulty = difficulty;

    const problems = await Problem.find(query).sort({ createdAt: -1 });
    res.json(problems);
  } catch (err) {
    console.error("Error fetching student problems:", err);
    res.status(500).json({ error: "Failed to fetch student problems" });
  }
});

// ✅ Delete a problem
router.delete("/:id", async (req, res) => {
  try {
    const deletedProblem = await Problem.findByIdAndDelete(req.params.id);
    if (!deletedProblem) {
      return res.status(404).json({ error: "Problem not found" });
    }
    res.json({ message: "Problem deleted successfully" });
  } catch (err) {
    console.error("Error deleting problem:", err);
    res.status(500).json({ error: "Failed to delete problem" });
  }
});

export default router;
