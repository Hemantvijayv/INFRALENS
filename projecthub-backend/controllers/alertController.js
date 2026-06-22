const Alert = require('../models/Alert.model');
const Notification = require("../models/notification.model");

// 1. POST: Create New Alert (Admin City Context Locked)
const createAlert = async (req, res) => {
  try {
    const { title, description, type, project } = req.body;

    const newAlert = new Alert({
      title,
      description,
      type,
      project,
      city: req.user.city, // Automated tracking to prevent injection
      createdBy: req.user.id
    });

    const savedAlert = await newAlert.save();

    // Trigger instant announcement feed notification to city block
    await Notification.create({
      type: "alert",
      title: `Critical Alert: ${type}`,
      message: `${title} - Project: ${project}`,
      city: req.user.city,
      alertId: savedAlert._id
    });

    res.status(201).json({ message: 'Alert successfully database me save ho gaya!', alert: savedAlert });
  } catch (error) {
    res.status(400).json({ message: 'Alert banane me error aaya', error: error.message });
  }
};

// 2. GET: Fetch Alerts (Strictly Isolated by User's or Admin's Active City)
const getAlertsByCity = async (req, res) => {
  try {
    // 💡 AUTOMATION UPGRADE: Request parameters par query se filter bypass nahi karne denge, 
    // token se dynamic check lagaya hai safety ke liye.
    const activeCity = req.user.city; 

    const alerts = await Alert.find({ city: activeCity }).sort({ createdAt: -1 });
    res.status(200).json(alerts);
  } catch (error) {
    res.status(500).json({ message: 'Alerts fetch nahi ho paye', error: error.message });
  }
};

// 3. DELETE: Delete Alert
const deleteAlert = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedAlert = await Alert.findByIdAndDelete(id);

    if (!deletedAlert) {
      return res.status(404).json({ message: 'Alert nahi mila!' });
    }

    res.status(200).json({ message: 'Alert successfully delete ho gaya!' });
  } catch (error) {
    res.status(500).json({ message: 'Alert deletion fail ho gaya', error: error.message });
  }
};

module.exports = { createAlert, getAlertsByCity, deleteAlert };