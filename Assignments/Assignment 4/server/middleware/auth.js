// Custom auth middleware (JWT bearer token).
// Protects routes that require a logged-in user (e.g. POST /api/orders).
// Sets req.user = { userId, email } when the token is valid.
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me-in-production";

module.exports = function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const parts = authHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ error: "Authentication required. Please log in." });
  }

  try {
    const payload = jwt.verify(parts[1], JWT_SECRET);
    req.user = { userId: payload.userId, email: payload.email };
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token. Please log in again." });
  }
};
