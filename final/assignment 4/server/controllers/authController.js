const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

function sendToken(res, status, user) {
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.status(status).json({ data: { token: token, user: { name: user.name, email: user.email } } });
}

exports.register = async (req, res, next) => {
  const { name, email, password } = req.body;

  if (typeof name !== "string" || name.trim().length < 2) {
    return res.status(400).json({ error: "Name must be at least 2 characters." });
  }
  if (typeof email !== "string" || !emailRegex.test(email.trim())) {
    return res.status(400).json({ error: "Enter a valid email." });
  }
  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters." });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash });
    sendToken(res, 201, user);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: "This email is already registered." });
    }
    next(err);
  }
};

exports.login = async (req, res, next) => {
  const { email, password } = req.body;

  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    const validPassword = user && (await bcrypt.compare(password, user.passwordHash));
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid email or password." });
    }
    sendToken(res, 200, user);
  } catch (err) {
    next(err);
  }
};
