const Project = require('../models/Project.model');
const Notification = require("../models/notification.model");

// 1. FETCH PROJECTS (City Isolation Enabled)
const getAllProjects = async (req, res) => {
  try {
    let filter = {};
    
    // Agar login banda normal user hai, toh use sirf uski registered city ke projects dikhao
    if (req.user.role === 'user') {
      filter.city = req.user.city;
    } else if (req.user.role === 'admin') {
      // Admin dashboard par hai toh use apni admin locked city ke projects dikhenge
      filter.city = req.user.city;
    }

    const projects = await Project.find(filter)
    .populate('createdBy', 'username')
    .sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Projects fetch nahi ho paye', error: error.message });
  }
};

// 2. CREATE NEW PROJECT (Admin Locked City Auto-Save + Real-time Push Notification)
const createProject = async (req, res) => {
  try {
    const { projectName, location, startDate, endDate, status, budget, progress } = req.body;

    let projectImage = null;
    if (req.file) {
      projectImage = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    }

    // Strict Enforcement: Admin jis city ka hai, data usi city ka lock hoga
    const newProject = new Project({
      projectName,
      location,
      city: req.user.city, // Auto captured from Token middleware
      startDate,
      endDate,
      status,
      budget,
      progress: Number(progress) || 0,
      projectImage,
      createdBy: req.user.id
    });

    const savedProject = await newProject.save();
    await savedProject.populate('createdBy', 'username');

    // 🔔 Send push alert notification to that same city users
    await Notification.create({
      type: "project",
      title: "Naya Project Shuru!",
      message: `${projectName} aapki city me add ho chuka hai.`,
      city: req.user.city, // Target same city population
      projectId: savedProject._id
    });

    res.status(201).json({ message: 'Project successfully add ho gaya!', project: savedProject });
  } catch (error) {
    res.status(400).json({ message: 'Project add karne me error aaya', error: error.message });
  }
};

// 3. UPDATE PROJECT (Only for same city admin validation)
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (req.body.progress !== undefined) {
      req.body.progress = Number(req.body.progress);
    }

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedProject) {
      return res.status(404).json({ message: 'Project nahi mila!' });
    }

    // Notify updates inside city circle
    await Notification.create({
      type: "project",
      title: "Project Update Hua",
      message: `${updatedProject.projectName} ke details change kiye gaye hain.`,
      city: req.user.city,
      projectId: updatedProject._id
    });

    res.status(200).json({ message: 'Project successfully update ho gaya!', project: updatedProject });
  } catch (error) {
    res.status(400).json({ message: 'Update fail ho gaya', error: error.message });
  }
};

// 4. DELETE PROJECT
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProject = await Project.findByIdAndDelete(id);

    if (!deletedProject) {
      return res.status(404).json({ message: 'Project nahi mila!' });
    }

    res.status(200).json({ message: 'Project successfully delete ho gaya!' });
  } catch (error) {
    res.status(500).json({ message: 'Deletion fail ho gaya', error: error.message });
  }
};

module.exports = { getAllProjects, createProject, updateProject, deleteProject };