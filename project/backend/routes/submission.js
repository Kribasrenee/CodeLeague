import express from "express";
import axios from "axios";
import Submission from "../models/Submission.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { source_code, language, studentId, problemId } = req.body;

    if (!source_code || !language || !studentId || !problemId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Execute code via Piston
    const response = await axios.post("https://emkc.org/api/v2/piston/execute", {
      language,
      source: source_code,
    });

    const output = response.data.output || "";
    const passed = !output.toLowerCase().includes("error"); // simple check

    const newSubmission = new Submission({
      studentId,
      problemId,
      code: source_code,
      language_id: 1, // optional mapping
      result: { output, passed },
    });

    await newSubmission.save();

    res.json({
      success: passed,
      message: passed
        ? "Code passed and submitted successfully"
        : "Code submitted, but testcases failed",
      result: { output, passed },
    });
  } catch (err) {
    console.error("Submit Code Error:", err.response?.data || err.message);
    res.status(500).json({ error: "Submission failed" });
  }
});

export default router;
