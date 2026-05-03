import express from 'express';
import { verifyAdmin } from '../middleware/auth.js';
import Contact from '../models/Contact.js';
import Admission from '../models/Admission.js';

const router = express.Router();

// Get all contacts
router.get('/contacts', verifyAdmin, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all admissions
router.get('/admissions', verifyAdmin, async (req, res) => {
  try {
    const admissions = await Admission.find().sort({ createdAt: -1 });
    res.json(admissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update admission status
router.put('/admissions/:id', verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const admission = await Admission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(admission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;