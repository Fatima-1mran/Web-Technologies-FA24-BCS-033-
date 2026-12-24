const Order = require("../models/Order");
const Product = require("../models/Product");

exports.create = async (req, res, next) => {
  const { items, shipping } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Your cart is empty." });
  }
  const badItem = items.some(
    (i) => !i || typeof i.id !== "string" || !Number.isInteger(i.qty) || i.qty < 1
  );
  if (badItem) {
    return res.status(400).json({ error: "Each item needs an id and a quantity of 1 or more." });
  }
  const fields = ["name", "email", "phone", "address"];
  if (!shipping || fields.some((f) => typeof shipping[f] !== "string" || !shipping[f].trim())) {
    return res.status(400).json({ error: "Name, email, phone and address are required." });
  }

  try {
    const products = await Product.find({ id: { $in: items.map((i) => i.id) } });

    const orderItems = [];
    for (const item of items) {
      const product = products.find((p) => p.id === item.id);
      if (!product) {
        return res.status(400).json({ error: "Unknown product: " + item.id });
      }
      orderItems.push({ id: product.id, name: product.name, price: product.price, qty: item.qty });
    }

    const total = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const order = await Order.create({ user: req.userId, items: orderItems, total, shipping });
    res.status(201).json({ data: order });
  } catch (err) {
    next(err);
  }
};
