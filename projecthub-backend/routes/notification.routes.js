const express = require("express");
const router = express.Router();
const { getNotifications, unreadCount, markAsRead } = require("../controllers/notification.controller");
const { authUser } = require("../middleware/auth.middleware");

// Lagaya security blanket taaki login user ko apni city ke alert updates push milein
router.get("/", authUser, getNotifications);
router.get("/unread-count", authUser, unreadCount);
router.put("/:id/read", authUser, markAsRead);

module.exports = router;