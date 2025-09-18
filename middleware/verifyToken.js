const jwt = require("jsonwebtoken");
const User = require("../models/User");

const verifyToken = async (req, res, next) => {
 
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ message: "No token" });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(payload.id); // attach user info
    next();
  } catch (err) {
    res.status(403).json({ message: "Token expired or invalid" });
  }
};

module.exports = verifyToken;
