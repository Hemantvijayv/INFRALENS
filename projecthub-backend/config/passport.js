const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const userModel = require("../models/user.model");
const path = require('path');

// Ensure ENV loaded
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,         
    clientSecret: process.env.GOOGLE_CLIENT_SECRET, 
    callbackURL: "http://localhost:3000/api/auth/google/infralens",
    passReqToCallback: true
  },
  async (req, accessToken, refreshToken, profile, done) => {
    try {
      const email = profile.emails[0].value;
      let user = await userModel.findOne({ email });

      let flow = "register";
      let city = "Jaipur";

      if (req.query.state) {
        try {
          const parsedState = JSON.parse(req.query.state);
          flow = parsedState.flow || "register";
          city = parsedState.city || "Jaipur";
        } catch (e) { console.error("State parse error:", e); }
      }

      if (!user) {
        if (flow === "login") return done(null, false, { message: "not-registered" });

        user = await userModel.create({
          username: profile.displayName.replace(/\s+/g, '').toLowerCase() + Math.floor(Math.random() * 1000),
          email: email,
          password: "google-auth-managed-password-secure",
          city: city,
          role: "user"
        });
      }
      return done(null, user);
    } catch (err) {
      return done(err, null);
    }
  }
));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

module.exports = passport;