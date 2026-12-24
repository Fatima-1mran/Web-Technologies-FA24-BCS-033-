const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

const roll = 33;
const perPage = (roll % 4) + 4;
const lowStock = (roll % 6) + 2;

const sortOptions = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: 1 },
};

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

router.get("/", async (req, res, next) => {
  try {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    const category = typeof req.query.category === "string" ? req.query.category : "";
    const sort = Object.keys(sortOptions).includes(req.query.sort) ? req.query.sort : "newest";

    const filter = {};
    if (q) filter.name = { $regex: escapeRegex(q), $options: "i" };
    if (category) filter.category = category;

    const total = await Product.countDocuments(filter);
    const totalPages = Math.max(1, Math.ceil(total / perPage));

    let page = Number(req.query.page);
    if (!Number.isInteger(page) || page < 1) page = 1;
    if (page > totalPages) page = totalPages;

    const products = await Product.find(filter)
      .sort(sortOptions[sort])
      .skip((page - 1) * perPage)
      .limit(perPage);

    const categories = await Product.distinct("category");
    const allCount = await Product.countDocuments();

    function pageUrl(number) {
      const params = new URLSearchParams({ q, category, sort, page: number });
      return "/?" + params.toString() + "#products";
    }

    res.render("index", {
      title: "Ray-Ban",
      products,
      categories,
      total,
      allCount,
      totalPages,
      page,
      q,
      category,
      sort,
      lowStock,
      pageUrl,
    });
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
