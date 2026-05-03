import express from 'express';
import Gallery from '../models/Gallery.js';

const router = express.Router();

// Get All Gallery Items
router.get('/all', async (req, res) => {
  try {
    const gallery = await Gallery.find().sort({ uploadedAt: -1 });
    res.json(gallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get Gallery by Category
router.get('/category/:category', async (req, res) => {
  try {
    const gallery = await Gallery.find({ category: req.params.category });
    res.json(gallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;