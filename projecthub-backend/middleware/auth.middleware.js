const jwt = require("jsonwebtoken");

// 👑 ADMIN PROTECTION LOCK
async function authAdmin(req, res, next) {
  const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Please login first. Token nahi mila!"
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Strict Check: Agar role admin nahi hai toh seedha block karo
    if (decoded.role !== "admin") {
      return res.status(403).json({
        message: "Aapke paas is action ko perform karne ki permission nahi hai! Only Admin allowed."
      });
    }

    // Dono formatting compatibility ke liye backend ko secure kar diya
    req.user = {
      ...decoded,
      id: decoded.id || decoded._id,
      _id: decoded.id || decoded._id
    };

    next();
  } catch (err) {
    console.log("ADMIN AUTH ERROR =>", err);
    return res.status(401).json({ message: "Unauthorized: Invalid or Expired Token" });
  }
}

// 👥 USER & ADMIN VIEW ACCESS LOCK
async function authUser(req, res, next) {
  const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Unauthorized: Please login first" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 💡 UPGRADE: User wale paths ko 'user' aur 'admin' dono dekh sakte hain!
    if (decoded.role !== "user" && decoded.role !== "admin") {
      return res.status(403).json({ message: "You don't have access to this page" });
    }

    // Safe payload mapping for both codebases
    req.user = {
      ...decoded,
      id: decoded.id || decoded._id,
      _id: decoded.id || decoded._id
    };

    next();
  } catch (err) {
    console.log("USER AUTH ERROR =>", err);
    return res.status(401).json({ message: "Unauthorized: Session expired" });
  }
}

module.exports = { authAdmin, authUser };