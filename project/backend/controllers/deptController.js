import Department from '../models/Department.js';

export const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find();
    res.json(departments); // <-- must return JSON
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch departments' });
  }
};

export const createDepartment = async (req, res) => {
  const { name, code } = req.body;
  try {
    const dept = new Department({ name, code });
    await dept.save();
    res.status(201).json(dept);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Invalid data' });
  }
};
