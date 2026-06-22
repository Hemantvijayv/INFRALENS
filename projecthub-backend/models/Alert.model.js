const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Alert title zaroori hai'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description zaroori hai'],
    trim: true
  },
  type: {
    type: String,
    enum: ['Info', 'Warning', 'Critical'],
    default: 'Info'
  },
  project: {
    type: String, // Project ka naam store karne ke liye
    required: [true, 'Project selection zaroori hai']
  },
  city: {
    type: String,
    required: [true, 'Admin ki locked city track karne ke liye']
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true // Track karne ke liye ki kis admin ne alert dala hai
  }
}, {
  timestamps: true // Isse createdAt (timestamp) automatic ban jayega
});

module.exports = mongoose.model('Alert', AlertSchema);