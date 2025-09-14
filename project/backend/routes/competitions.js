// routes/competitions.js
import express from 'express';
import Competition from '../models/Competition.js';

const router = express.Router();

// ✅ GET all competitions
router.get('/', async (req, res) => {
  try {
    const competitions = await Competition.find().sort({ startDate: 1 });
    res.json(competitions);
  } catch (err) {
    console.error('Error fetching competitions:', err);
    res.status(500).json({ error: 'Failed to fetch competitions' });
  }
});

// ✅ POST new competition
router.post('/', async (req, res) => {
  const { title, dept, startDate, endDate } = req.body;

  if (!title || !dept || !startDate || !endDate) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const newCompetition = new Competition({ title, dept, startDate, endDate });
    await newCompetition.save();
    res.status(201).json(newCompetition);
  } catch (err) {
    console.error('Error saving competition:', err);
    res.status(500).json({ error: 'Failed to save competition' });
  }
});

// ✅ DELETE a competition by ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await Competition.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Competition not found' });
    }
    res.json({ message: 'Competition deleted successfully' });
  } catch (err) {
    console.error('Error deleting competition:', err);
    res.status(500).json({ error: 'Failed to delete competition' });
  }
});

export default router;
