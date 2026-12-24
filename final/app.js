require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");

const logger = require("./middleware/logger");
const shopRoutes = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 3000;

for (const key of ["MONGO_URI"]) {
  if (!process.env[key]) {
    console.error(key + " is missing. Copy .env.example to .env and fill it in.");
    process.exit(1);
  }
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(logger);
app.use(express.static(path.join(__dirname, "public")));

app.use("/", shopRoutes);

app.use((req, res) => {
  res.status(404).render("404", { title: "Page not found | Ray-Ban", message: "Page not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("500", { title: "Error | Ray-Ban" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB: " + err.message);
    process.exit(1);
  });
