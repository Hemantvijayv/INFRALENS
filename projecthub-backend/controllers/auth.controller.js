const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// 1. MANUAL REGISTER
async function registerUser(req, res) {
  try {
    const { username, email, password, city } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
      $or: [{ username }, { email }]
    });

    if (isUserAlreadyExists) {
      return res.status(409).json({ message: "User ya Email pehle se register hai!" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      username,
      email,
      password: hash,
      city: city || "Jaipur",
      role: 'user'
    });

    const token = jwt.sign({
      id: user._id,
      role: user.role,
      city: user.city,
    }, process.env.JWT_SECRET, { expiresIn: '30d' });

    res.cookie("token", token, { 
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 30 * 24 * 60 * 60 * 1000 
    });

    res.status(201).json({
      message: "User register successfully",
      user: { id: user._id, username: user.username, email: user.email, city: user.city, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 2. MANUAL LOGIN
async function loginUser(req, res) {
  try {
    const { username, email, password } = req.body;
    const user = await userModel.findOne({ $or: [{ username }, { email }] });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    const token = jwt.sign({ id: user._id, role: user.role, city: user.city }, process.env.JWT_SECRET, { expiresIn: '30d' });

    res.cookie("token", token, { httpOnly: true, sameSite: 'lax', maxAge: 30 * 24 * 60 * 60 * 1000 });
    
    return res.status(200).json({
      message: "Login successful",
      user: { id: user._id, username: user.username, email: user.email, role: user.role, city: user.city }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// 3. GOOGLE OAUTH SUCCESS
async function googleAuthSuccess(req, res) {
  try {
    if (!req.user) return res.redirect("http://localhost:5173/login?error=not_registered");

    const token = jwt.sign({ id: req.user._id, role: req.user.role, city: req.user.city }, process.env.JWT_SECRET, { expiresIn: '30d' });

    // 💡 Yahan 'domain' specify mat karo, sirf path aur httpOnly rakho
    res.cookie("token", token, { 
        httpOnly: true, 
        sameSite: 'lax', 
        maxAge: 30 * 24 * 60 * 60 * 1000 
    });

    // Redirect se pehle ye confirm karo ki cookie set ho gayi hai
    return res.redirect("http://localhost:5173/dashboard"); 
  } catch (err) {
    return res.redirect("http://localhost:5173/login?error=server_error");
  }
}

// 4. FETCH CURRENT LOGGED-IN USER (Frontend Context ke liye zaroori)
async function getMe(req, res) {
  try {
    console.log("Cookies received by backend:", req.cookies);
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "No token found" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id).select("-password");
    
    if (!user) return res.status(404).json({ message: "User not found" });

    return res.status(200).json(user);
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// 5. LOGOUT
async function logoutUser(req, res) {
  // Same options jo cookie set karte waqt diye the
  res.clearCookie("token", {
    httpOnly: true,
    secure: false, // Production mein true
    sameSite: 'lax',
    path: '/'
  });
  
  res.status(200).json({ message: "User logged out successfully" });
}

// 6. GET ALL USERS
async function getAllUsers(req, res) {
  try {
    const users = await userModel.find().select("-password");
    return res.status(200).json({ success: true, users });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = { registerUser, loginUser, getAllUsers, logoutUser, googleAuthSuccess, getMe };