// controllers/studentController.js
import Student from '../models/Student.js';

// 🔹 Get students filtered by class only (B.Sc-IS)
export const getStudents = async (req, res) => {
  try {
    const studentClass = req.query.class; // frontend sends ?class=B.Sc-IS

    const filter = {};
    if (studentClass) {
      filter.class = { $regex: `^${studentClass}$`, $options: 'i' }; // case-insensitive
    }

    const students = await Student.find(filter).select('-password'); // exclude password
    res.json(students);
  } catch (err) {
    console.error('Error fetching students:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

// 🔹 Create a new student
export const createStudent = async (req, res) => {
  try {
    const { name, email, password, rollNo, deptId, class: studentClass, year, githubHandle, codeforcesHandle } = req.body;

    if (!name || !email || !password || !rollNo || !studentClass || !year || !deptId) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    const student = new Student({
      name,
      email,
      password,
      rollNo,
      class: studentClass,
      year,
      deptId,
      githubHandle: githubHandle || '',
      codeforcesHandle: codeforcesHandle || '',
      xp: 0,
      streak: 0,
      level: 'Bronze',
      badges: []
    });

    await student.save();
    res.status(201).json({ message: 'Student created successfully', student });
  } catch (err) {
    console.error('Error creating student:', err);
    res.status(400).json({ error: 'Invalid data' });
  }
};

// 🔹 Update student stats (XP, streak, level, badges)
export const updateStudentStats = async (req, res) => {
  const { xp, streak, level, badges } = req.body;

  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      {
        ...(xp !== undefined && { xp }),
        ...(streak !== undefined && { streak }),
        ...(level && { level }),
        ...(badges && { badges })
      },
      { new: true }
    ).select('-password'); // exclude password

    if (!updatedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json({ message: 'Student stats updated', student: updatedStudent });
  } catch (err) {
    console.error('Error updating student stats:', err);
    res.status(500).json({ error: 'Failed to update student stats' });
  }
};
