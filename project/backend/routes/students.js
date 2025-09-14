import express from 'express';
import { 
  getStudents, 
  createStudent, 
  updateStudentStats // new controller for XP/streak/level
} from '../controllers/studentController.js';

const router = express.Router();

/**
 * @route   GET /api/students
 * @desc    Get all students (with optional filters: deptId, class)
 * @query   ?deptId=IS&class=B.Sc
 */
router.get('/', getStudents);

/**
 * @route   POST /api/students
 * @desc    Create a new student
 */
router.post('/', createStudent);

/**
 * @route   PATCH /api/students/:id/stats
 * @desc    Update student's XP, streak, level, or badges
 * @body    { xp, streak, level, badges }
 */
router.patch('/:id/stats', updateStudentStats);

export default router;
