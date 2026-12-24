require("dotenv").config();
const path = require("path");
const express = require("express");

const logger = require("./middleware/logger");
const shopRoutes = require("./routes/shop");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(logger);
app.use(express.static(path.join(__dirname, "public")));

app.use("/", shopRoutes);

app.listen(PORT, () => console.log("Server running on http://localhost:" + PORT));
