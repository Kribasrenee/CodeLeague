import express from "express";
import Problem from "../models/Problem.js";

const router = express.Router();

// Get problems by class
router.get("/:class", async (req, res) => {
  try {
    const { class: className } = req.params;
    const problems = await Problem.find({ class: className });
    res.json(problems);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
