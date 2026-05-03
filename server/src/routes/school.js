import express from 'express';

const router = express.Router();

// School Information
router.get('/info', (req, res) => {
  res.json({
    name: 'Gyan Kunj Public School',
    tagline: 'Excellence in Education',
    description: 'Nurturing young minds from Nursery to Class 8',
    address: 'Your School Address',
    phone: '+91-XXXXXXXXXX',
    email: 'info@gyankunjschool.com',
    established: '2015',
    classes: ['Nursery', 'KG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8']
  });
});

// Principal's Message
router.get('/principal', (req, res) => {
  res.json({
    name: 'Dr. Rajesh Kumar',
    message: 'Welcome to Gyan Kunj Public School. We are committed to providing holistic education that nurtures academic excellence and personal growth.',
    image: '/images/principal.jpg'
  });
});

export default router;