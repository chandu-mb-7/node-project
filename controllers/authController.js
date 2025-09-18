const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sendMail = require("../utils/sendMails");



// Register
const register = async (req, res) => {
  try {
    const { name, fname, lname,  email, password, confirmPassword } = req.body;
    if (!name || !fname || !lname || !email || !password || !confirmPassword)
      return res.json({ success: false, message: "All fields required", data: [] });

    if (password !== confirmPassword)
      return res.json({ success: false, message: "Passwords do not match", data: [] });

    if (await User.findOne({ email }))
      return res.json({ success: false, message: "Email already registered", data: [] });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, fname, lname, email, password: hashedPassword });

    res.json({ success: true, message: "Registration successful", data: newUser });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, data: [] });
  }
};

// Login

const login = async (req, res) => { 
  try {
    const { email, password } = req.body;

   
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success: false, message: "Invalid email or password" });

    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(400).json({ success: false, message: "Invalid email or password" });

    
    const payload = { id: user.id, email: user.email };

   
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });

    // send login email here
    await sendMail(user.email, "Login Alert", "You have successfully logged in!");


    res.json({
      success: true,
      message: "Login successful",
      accessToken,
      refreshToken
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};




// Refresh Access Token

const refreshAccessToken = (req, res) => {
   console.log("BODY:", req.body);
  const { token } = req.body;
  if (!token) return res.status(401).json({ message: "No token" });

  try {
    const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
    const accessToken = jwt.sign({ id: payload.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ accessToken });
  } catch {
    res.status(403).json({ message: "Invalid token" });
  }
};

module.exports = { register, login,  refreshAccessToken };
