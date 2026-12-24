const Product = require("../models/Product");

exports.list = async (req, res, next) => {
  try {
    const products = await Product.find().select("-_id");
    res.status(200).json({ data: products });
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: req.params.id }).select("-_id");
    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }
    res.status(200).json({ data: product });
  } catch (err) {
    next(err);
  }
};
