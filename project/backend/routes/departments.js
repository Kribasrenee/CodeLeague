// routes/departments.js
import express from 'express';

const router = express.Router();

// sample departments data
const departments = [
  { _id: "cse", name: "Computer Science Engineering", code: "CSE" },
  { _id: "it", name: "Information Technology", code: "IT" },
  { _id: "ece", name: "Electronics and Communication", code: "ECE" },
];

// GET /api/departments
router.get('/', (req, res) => {
  res.json(departments);
});

export default router;
