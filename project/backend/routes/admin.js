// routes/admin.js
import express from 'express';
import Student from '../models/Student.js';
import Problem from '../models/Problem.js';
import Submission from '../models/Submission.js';

const router = express.Router();

/**
 * @route   POST /api/admin/add-student
 * @desc    Add a new student
 */
router.post('/add-student', async (req, res) => {
  try {
    const { name, email, rollNo, deptId, class: studentClass, githubHandle, codeforcesHandle } = req.body;

    if (!name || !email || !rollNo || !deptId || !studentClass) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    const newStudent = new Student({
      name,
      email,
      rollNo,
      deptId,
      class: studentClass,
      githubHandle,
      codeforcesHandle,
      role: 'student',
    });

    await newStudent.save();
    res.status(201).json({ message: 'Student added successfully', student: newStudent });
  } catch (error) {
    console.error('Error adding student:', error);
    res.status(500).json({ message: 'Error adding student', error: error.message });
  }
});

/**
 * @route   GET /api/admin/students
 * @desc    Get all students (with optional filters: deptId, class)
 * @query   ?deptId=IS&class=B.Sc
 */
router.get('/students', async (req, res) => {
  try {
    const { deptId, class: studentClass } = req.query;
    const filter = {};

    if (deptId) filter.deptId = deptId;
    if (studentClass) filter.class = studentClass;

    const students = await Student.find(filter);
    res.json(students);
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ message: 'Error fetching students', error: error.message });
  }
});

/**
 * @route   GET /api/admin/stats
 * @desc    Get platform stats (students, problems, submissions, competitions)
 */
router.get('/stats', async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalProblems = await Problem.countDocuments();
    const totalSubmissions = await Submission.countDocuments();

    res.json({
      totalStudents,
      totalProblems,
      totalSubmissions,
      activeCompetitions: 0, // Placeholder, update if you add competitions collection
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
});

export default router;
