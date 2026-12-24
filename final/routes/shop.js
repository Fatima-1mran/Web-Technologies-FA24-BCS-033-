const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find();
    res.render("index", { title: "Ray-Ban", products });
  } catch (err) {
    next(err);
  }
});

router.get("/sunglasses", (req, res) => {
  res.redirect("/#products");
});

router.get("/products/:id", async (req, res, next) => {
  try {
    let product = null;
    if (mongoose.isValidObjectId(req.params.id)) {
      product = await Product.findById(req.params.id);
    }
    if (!product) {
      return res.status(404).render("404", { title: "Product not found | Ray-Ban", message: "Product not found" });
    }
    res.render("product", { title: product.name + " | Ray-Ban", product });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
