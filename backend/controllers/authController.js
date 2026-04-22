const User = require("../models/user");

const register = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    const user = new User({ username, password });
    await user.save();

    res.json({ success: true, message: "User registered successfully" });
  } catch (error) {
    console.log("Register error:", error.message);

    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    res.status(500).json({
      success: false,
      message: "Server error. Check if MongoDB is running.",
    });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const user = await User.findOne({ username, password });

    if (user) {
      return res.json({ success: true, message: "Login successful" });
    }

    res.status(401).json({ success: false, message: "Invalid username or password" });
  } catch (error) {
    console.log("Login error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error. Check if MongoDB is running.",
    });
  }
};

module.exports = {
  register,
  login,
};
