import Student from '../models/Student.js';
import Problem from '../models/Problem.js';
import Submission from '../models/Submission.js';

export const getStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalProblems = await Problem.countDocuments();
    const totalSubmissions = await Submission.countDocuments();

    res.json({
      totalStudents,
      totalProblems,
      totalSubmissions,
      activeCompetitions: 0 // placeholder
    });
  } catch (err) {
    console.error("Error in getStats:", err);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
};
