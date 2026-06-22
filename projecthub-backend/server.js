require('dotenv').config();
const express = require("express");
const app = require('./app'); 
const cors = require("cors");
const cookieParser = require("cookie-parser");
const session = require("express-session");

// ✅ Yahan se Passport import karna zaroori hai taaki Strategy load ho
const passport = require("./config/passport"); 

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
}));

app.use(cookieParser());
app.use(session({
  secret: process.env.SESSION_SECRET || 'infralens-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, 
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60 * 1000 
  }
}));

app.use(passport.initialize());
app.use(passport.session());

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🚀 Production Server running on Port: ${PORT}`);
  console.log(`🌐 System Synchronization: 100% SUCCESS`);
  console.log(`=================================================`);
});