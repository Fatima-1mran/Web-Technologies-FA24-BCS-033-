const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();

router.get("/login", (req, res) => {
  if (req.session.isAdmin) return res.redirect("/admin/products");
  res.render("admin/login", { title: "Admin login | Ray-Ban" });
});

router.post("/login", (req, res) => {
  if (req.body.password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render("admin/login", {
      title: "Admin login | Ray-Ban",
      error: ["Wrong password"],
    });
  }
  req.session.isAdmin = true;
  res.redirect("/admin/products");
});

router.use(requireAdmin);

router.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("connect.sid");
    res.redirect("/admin/login");
  });
});

const categories = Product.schema.path("category").enumValues;

function formData(body) {
  const data = {
    name: body.name,
    price: body.price,
    category: body.category,
    image: body.image,
    description: body.description,
  };
  if (body.stock !== "") data.stock = body.stock;
  return data;
}

function showForm(res, status, action, product, errors) {
  res.status(status).render("admin/form", {
    title: "Product form | Ray-Ban",
    action,
    product,
    errors,
    categories,
  });
}

function notFound(res) {
  res.status(404).render("404", { title: "Product not found | Ray-Ban", message: "Product not found" });
}

async function productExists(id) {
  return mongoose.isValidObjectId(id) && (await Product.exists({ _id: id }));
}

router.get("/products", async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1, _id: -1 });
    res.render("admin/products", { title: "Admin | Ray-Ban", products });
  } catch (err) {
    next(err);
  }
});

router.get("/products/new", (req, res) => {
  showForm(res, 200, "/admin/products", {}, []);
});

router.post("/products", async (req, res, next) => {
  try {
    await Product.create(formData(req.body));
    req.flash("success", "Product created");
    res.redirect("/admin/products");
  } catch (err) {
    if (err.name !== "ValidationError") return next(err);
    const errors = Object.values(err.errors).map((e) => e.message);
    showForm(res, 422, "/admin/products", req.body, errors);
  }
});

router.get("/products/:id/edit", async (req, res, next) => {
  try {
    if (!(await productExists(req.params.id))) return notFound(res);
    const product = await Product.findById(req.params.id);
    showForm(res, 200, "/admin/products/" + product._id, product, []);
  } catch (err) {
    next(err);
  }
});

router.post("/products/:id", async (req, res, next) => {
  try {
    if (!(await productExists(req.params.id))) return notFound(res);
    await Product.findByIdAndUpdate(req.params.id, formData(req.body), { runValidators: true });
    req.flash("success", "Product updated");
    res.redirect("/admin/products");
  } catch (err) {
    if (err.name !== "ValidationError" && err.name !== "CastError") return next(err);
    const errors = err.errors ? Object.values(err.errors).map((e) => e.message) : [err.message];
    showForm(res, 422, "/admin/products/" + req.params.id, req.body, errors);
  }
});

router.post("/products/:id/delete", async (req, res, next) => {
  try {
    if (!(await productExists(req.params.id))) return notFound(res);
    await Product.findByIdAndDelete(req.params.id);
    req.flash("success", "Product deleted");
    res.redirect("/admin/products");
  } catch (err) {
    next(err);
  }
});

module.exports = router;
