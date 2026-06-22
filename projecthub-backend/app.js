const express = require('express');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser'); // 👈 Cookie read karne ke liye compulsory hai
const passport = require('passport'); // 👈 Google OAuth initialize karne ke liye
const connectDB = require('./db/db');

// Saare Routing Modules ke Imports
const projectRoutes = require('./routes/projectRoutes');
const alertRoutes = require('./routes/alertRoutes');
const authRoutes = require('./routes/auth.route'); // 👈 Naya Auth Route Layer
const notificationRoutes = require('./routes/notification.routes'); // 👈 Naya Notification Route Layer

const app = express();

// Database Connection Invoke
connectDB();

// Global Middlewares Configuration
app.use(cors({
  origin: "http://localhost:5173", // Frontend React server origin url
  credentials: true // Cookies pass karne ke liye allow-lock
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // Cookie parser runtime trigger activate

// Passport Framework Configuration
app.use(passport.initialize()); // 👈 Passport active lock system

// Uploaded static assets routing configuration
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Main System Core API Router Mount Points
app.use('/api/auth', authRoutes); // 👈 Auth Router Active
app.use('/api/projects', projectRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/notifications', notificationRoutes); // 👈 Notification Router Active

// Global Centralized Error Handling Middleware (Multer + Runtime errors)
app.use((err, req, res, next) => {
  if (err instanceof require('multer').MulterError) {
    return res.status(400).json({ message: 'Multer Image upload error', error: err.message });
  } else if (err) {
    return res.status(400).json({ message: err.message || 'System crash protected!' });
  }
  next();
});

module.exports = app;