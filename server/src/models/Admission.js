import mongoose from 'mongoose';

const admissionSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true
  },
  class: {
    type: String,
    required: true
  },
  parentName: String,
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  address: String,
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'accepted', 'rejected'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Admission', admissionSchema);