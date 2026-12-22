require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const logger = require("./middleware/logger");
const authMiddleware = require("./middleware/auth");
const productsRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const ordersRoutes = require("./routes/orders");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me-in-production";
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "assignment4";

// --- Middleware ---
app.use(cors()); // let the frontend (served on another port) call this API
app.use(express.json());
app.use(logger); // custom request logger middleware

let db;

async function start() {
  const client = new MongoClient(MONGO_URI);
  await client.connect();
  console.log("Connected to MongoDB at " + MONGO_URI);
  db = client.db(DB_NAME);

  // --- API routes (mounted after the database connection is ready) ---
  app.use("/api/products", productsRoutes(db));
  app.use("/api/auth", authRoutes(db, JWT_SECRET));
  app.use("/api/orders", ordersRoutes(db, authMiddleware));

  // 404 for unknown API routes (must come after the specific routes)
  app.use("/api", function (req, res) {
    res.status(404).json({ error: "API route not found" });
  });

  // Global error handler
  app.use(function (err, req, res, next) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  });

  // Seed products from Assignment 3 data if the collection is empty,
  // so the API works out of the box.
  const productCount = await db.collection("products").countDocuments();
  if (productCount === 0) {
    const seed = require("./seed-data/products.json");
    const docs = seed.map(function (p) {
      return { ...p, createdAt: new Date() };
    });
    await db.collection("products").insertMany(docs);
    console.log("Seeded " + docs.length + " products into the 'products' collection.");
  }

  app.listen(PORT, function () {
    console.log("Backend running on http://localhost:" + PORT);
    console.log("Database: " + MONGO_URI + " / " + DB_NAME);
    console.log("Endpoints:");
    console.log("  GET    /api/products");
    console.log("  GET    /api/products/:id");
    console.log("  POST   /api/auth/register");
    console.log("  POST   /api/auth/login");
    console.log("  POST   /api/orders        (protected - requires Authorization: Bearer <token>)");
  });
}

start().catch(function (err) {
  console.error("Failed to start server:", err);
  process.exit(1);
});
