const Product = require("../models/Product");

exports.home = async (req, res, next) => {
  try {
    const products = await Product.find({ isNew: true }).lean();
    res.render("index", { title: "Ray-Ban", products });
  } catch (err) {
    next(err);
  }
};

exports.sunglasses = async (req, res, next) => {
  try {
    const products = await Product.find().lean();
    res.render("sunglasses", { title: "Sunglasses | Ray-Ban", products });
  } catch (err) {
    next(err);
  }
};

exports.product = async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: req.params.id }).lean();
    if (!product) {
      return res.status(404).render("404", { title: "Not found | Ray-Ban" });
    }
    res.render("product", { title: product.name + " | Ray-Ban", product });
  } catch (err) {
    next(err);
  }
};

exports.cart = (req, res) => res.render("cart", { title: "Cart | Ray-Ban" });
exports.checkout = (req, res) => res.render("checkout", { title: "Checkout | Ray-Ban" });
exports.login = (req, res) => res.render("login", { title: "Login | Ray-Ban" });
exports.register = (req, res) => res.render("register", { title: "Register | Ray-Ban" });
