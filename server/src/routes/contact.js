import express from 'express';
import Contact from '../models/Contact.js';

const router = express.Router();

// Submit Contact Form
router.post('/submit', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !phone || !message) {
      return res.status(400).json({ message: 'All fields required' });
    }

    const contact = new Contact({
      name,
      email,
      phone,
      subject,
      message
    });

    await contact.save();
    res.status(201).json({
      message: 'Thank you! We will contact you soon.',
      contact
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Contacts (Admin)
router.get('/all', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;