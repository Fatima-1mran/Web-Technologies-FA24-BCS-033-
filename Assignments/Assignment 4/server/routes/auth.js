const { Router } = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

module.exports = function authRoutes(db, jwtSecret) {
  const router = Router();

  // POST /api/auth/register — create a real user account (password hashed with bcrypt)
  router.post("/register", async function (req, res) {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email and password are required." });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters." });
    }

    const existing = await db.collection("users").findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ error: "An account with this email already exists." });
    }

    // Password is hashed before storage — never stored in plain text.
    const passwordHash = await bcrypt.hash(password, 10);

    const user = {
      name: name.trim(),
      email: email.toLowerCase(),
      passwordHash: passwordHash,
      createdAt: new Date(),
    };

    const result = await db.collection("users").insertOne(user);
    const token = jwt.sign(
      { userId: result.insertedId.toString(), email: user.email },
      jwtSecret,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Account created successfully",
      token: token,
      user: { id: result.insertedId.toString(), name: user.name, email: user.email },
    });
  });

  // POST /api/auth/login — log in and receive a JWT token
  router.post("/login", async function (req, res) {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const user = await db.collection("users").findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = jwt.sign(
      { userId: user._id.toString(), email: user.email },
      jwtSecret,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Logged in successfully",
      token: token,
      user: { id: user._id.toString(), name: user.name, email: user.email },
    });
  });

  return router;
};
