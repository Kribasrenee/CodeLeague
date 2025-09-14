// routes/auth.js
import express from 'express';
import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.js';
import Student from '../models/Student.js';

const router = express.Router();

/* ---------------- Admin Registration ---------------- */
router.post('/admin/register', async (req, res) => {
  const { name, email, password, employeeId, department, institution } = req.body;

  if (!name || !email || !password || !employeeId)
    return res.status(400).json({ error: "Please fill in all required fields" });

  try {
    const existingAdmin = await Admin.findOne({ $or: [{ email }, { employeeId }] });
    if (existingAdmin)
      return res.status(400).json({ error: "Admin with this email or employee ID already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = new Admin({
      name,
      email,
      password: hashedPassword,
      employeeId,
      department,
      institution,
      role: "admin"
    });

    await admin.save();

    return res.status(201).json({
      message: "Admin registered successfully",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        employeeId: admin.employeeId,
        department: admin.department,
        institution: admin.institution,
        role: admin.role
      }
    });
  } catch (err) {
    console.error("Admin registration error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

/* ---------------- Student Registration ---------------- */
router.post('/student/register', async (req, res) => {
  const { name, email, password, rollNo, deptId, class: studentClass, year } = req.body;

  if (!name || !email || !password || !rollNo)
    return res.status(400).json({ error: "Please fill in all required fields" });

  try {
    const existingStudent = await Student.findOne({ $or: [{ email }, { rollNo }] });
    if (existingStudent)
      return res.status(400).json({ error: "Student with this email or roll number already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const student = new Student({
      name,
      email,
      password: hashedPassword,
      rollNo,
      deptId,
      class: studentClass,
      year,
      role: "student"
    });

    await student.save();

    return res.status(201).json({
      message: "Student registered successfully",
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        rollNo: student.rollNo,
        deptId: student.deptId,
        class: student.class,
        year: student.year,
        role: student.role
      }
    });
  } catch (err) {
    console.error("Student registration error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

/* ---------------- Admin Login ---------------- */
router.post('/admin/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: "Please provide email and password" });

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).json({ error: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    return res.status(200).json({
      message: "Login successful",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        department: admin.department,
        institution: admin.institution,
        role: admin.role
      }
    });
  } catch (err) {
    console.error("Admin login error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

/* ---------------- Student Login ---------------- */
router.post('/student/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: "Please provide email and password" });

  try {
    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ error: "Student not found" });

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    return res.status(200).json({
      message: "Login successful",
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        rollNo: student.rollNo,
        deptId: student.deptId,
        class: student.class,
        year: student.year,
        role: student.role
      }
    });
  } catch (err) {
    console.error("Student login error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

export default router;
