const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.render("index", { title: "Ray-Ban" });
});

router.get("/sunglasses", (req, res) => {
  res.redirect("/#products");
});

router.get("/products/:id", (req, res) => {
  res.render("product", { title: "RB2236 | Ray-Ban" });
});

module.exports = router;
