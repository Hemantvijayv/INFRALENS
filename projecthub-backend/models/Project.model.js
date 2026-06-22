const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  projectName: {
    type: String,
    required: [true, 'Project name zaroori hai'],
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Location zaroori hai'],
    trim: true
  },
  city: {
    type: String,
    required: [true, 'City selection locked honi chahiye'],
    trim: true
  },
  startDate: {
    type: String,
    default: ''
  },
  endDate: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['Ongoing', 'Completed', 'At Risk', 'Delayed'],
    default: 'Ongoing'
  },
  budget: {
    type: String,
    default: '0'
  },
  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  projectImage: {
    type: String,
    default: null // Cloud URL ya Local path store karega
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true // Project kis admin ne upload kiya hai, uska record rakhega
  }
}, {
  timestamps: true // Isse createdAt aur updatedAt automatic ban jayega
});

module.exports = mongoose.model('Project', ProjectSchema);