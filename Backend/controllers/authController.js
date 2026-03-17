const bcrypt = require("bcrypt");
const User = require("../models/User");

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password are required." });

    const userExist = await User.findOne({ email });
    if (userExist)
      return res.status(400).json({ message: "User already exists." });

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ email, password: hashedPassword });

    res.status(201).json({ message: "Registration done successfully." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || "Register failed." });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password are required." });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(401).json({ message: "Invalid email or password." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid email or password." });

    req.session.userId = user._id;
    res
      .status(200)
      .json({ message: "Login successful.", user: { email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message || "Login failed." });
  }
};

exports.dashboard = (req, res) => {
  if (!req.session.userId)
    return res.status(401).json({ message: "Not logged in." });
  res.status(200).json({ message: "Logged in.", userId: req.session.userId });
};

exports.logout = async (req, res) => {
  try {
    if (!req.session.userId)
      return res.status(200).json({ message: "Already logged out." });

    await new Promise((resolve, reject) => {
      req.session.destroy((err) => (err ? reject(err) : resolve()));
    });

    res.clearCookie("connect.sid");
    res.status(200).json({ message: "Logout successful." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Could not log out." });
  }
};
