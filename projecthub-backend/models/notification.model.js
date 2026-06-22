const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["project", "alert"],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true, // Notification ko specific city ke users tak filter karne ke liye
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project", // Aapke collection ka naam capital 'Project' hai
      default: null,
    },
    alertId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Alert",
      default: null,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Notification = mongoose.model("Notification", notificationSchema);
module.exports = Notification;