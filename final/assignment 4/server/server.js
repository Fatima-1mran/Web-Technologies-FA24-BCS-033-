require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const mongoose = require("mongoose");

const logger = require("./middleware/logger");
const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/orders");
const pageRoutes = require("./routes/pages");

if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error("MONGO_URI or JWT_SECRET is missing. Copy .env.example to .env first.");
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(morgan("dev"));
app.use(logger);
app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ error: "Route not found." });
});

app.use(express.static(path.join(__dirname, "..", "client")));
app.use("/", pageRoutes);

app.use((req, res) => {
  res.status(404).render("404", { title: "Not found | Ray-Ban" });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.status || 500;
  const message = status === 400 ? "Invalid JSON in request body." : "Something went wrong on the server.";
  res.status(status).json({ error: message });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1);
  });
