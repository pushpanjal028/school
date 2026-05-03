import express from 'express';
import Admission from '../models/Admission.js';

const router = express.Router();

// Submit Admission Form
router.post('/submit', async (req, res) => {
  try {
    const { studentName, class: classLevel, parentName, email, phone, address } = req.body;

    // Validation
    if (!studentName || !classLevel || !email || !phone) {
      return res.status(400).json({ 
        success: false,
        message: 'Student name, class, email, and phone are required' 
      });
    }

    // Create new admission
    const admission = new Admission({
      studentName,
      class: classLevel,
      parentName,
      email,
      phone,
      address,
      status: 'pending'
    });

    // Save to database
    await admission.save();

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully! We will contact you soon.',
      admission
    });

  } catch (error) {
    console.error('Admission Error:', error);
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
});

// Get all admissions (for admin)
router.get('/all', async (req, res) => {
  try {
    const admissions = await Admission.find().sort({ createdAt: -1 });
    res.json(admissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;