const express = require("express");
const router = express.Router();
const passport = require("passport");
const { 
  registerUser, 
  loginUser, 
  getAllUsers, 
  logoutUser, 
  googleAuthSuccess, 
  getMe 
} = require('../controllers/auth.controller');

// 1. MANUAL AUTH ROUTES
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.get('/getalluser', getAllUsers);

// 2. SESSION CHECK ROUTE (Frontend Context ke liye ZAROORI hai)
router.get('/me', getMe);

// 3. GOOGLE OAUTH ROUTES
router.get('/google', (req, res, next) => {
    // Flow aur City ko state mein lekar chal rahe hain
    const state = JSON.stringify({
        flow: req.query.flow || 'register',
        city: req.query.city || 'Jaipur'
    });
    
    passport.authenticate('google', { 
        scope: ['profile', 'email'],
        state: state 
    })(req, res, next);
});

router.get('/google/infralens', 
    passport.authenticate('google', { 
        failureRedirect: "http://localhost:5173/login?error=not_registered",
        session: false // JWT use kar rahe hain
    }), 
    googleAuthSuccess // Controller token set karke dashboard redirect karega
);

module.exports = router;