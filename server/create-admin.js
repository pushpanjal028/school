import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import dotenv from 'dotenv';
import Admin from './src/models/Admin.js';

dotenv.config();

async function createAdmin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: 'admin@gyankunjschool.com' });
    if (existingAdmin) {
      console.log('⚠️ Admin already exists!');
      process.exit(0);
    }

    // Create new admin
    const admin = new Admin({
      email: 'admin@gyankunjschool.com',
      password: 'Admin@12345',
      name: 'School Admin',
      role: 'admin'
    });

    await admin.save();
    console.log('✅ Admin created successfully!');
    console.log('📧 Email: admin@gyankunjschool.com');
    console.log('🔐 Password: Admin@12345');
    console.log('\n⚠️ IMPORTANT: Change this password after first login!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

createAdmin();