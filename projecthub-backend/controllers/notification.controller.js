const Notification = require("../models/notification.model");

// 1. FETCH NOTIFICATIONS (City Filter Locked)
async function getNotifications(req, res) {
  try {
    const notifications = await Notification.find({ city: req.user.city })
      .sort({ createdAt: -1 });

    res.status(200).json({ notifications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 2. COUNT UNREAD NOTIFICATIONS
async function unreadCount(req, res) {
  try {
    const count = await Notification.countDocuments({
      city: req.user.city,
      isRead: false
    });

    res.status(200).json({ count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 3. MARK NOTIFICATION AS READ
async function markAsRead(req, res) {
  try {
    const { id } = req.params;

    const notification = await Notification.findByIdAndUpdate(
      id,
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({ message: "Notification nahi mila!" });
    }

    res.status(200).json({ message: "Marked as read successfully", notification });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { getNotifications, unreadCount, markAsRead };