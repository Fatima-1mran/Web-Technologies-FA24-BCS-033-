const { Router } = require("express");

module.exports = function ordersRoutes(db, authMiddleware) {
  const router = Router();

  // POST /api/orders — create an order tied to the logged-in user (protected route: 401 if not logged in)
  router.post("/", authMiddleware, async function (req, res) {
    const { items } = req.body || {};

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Your cart is empty. Add items before placing an order." });
    }

    const orderItems = [];
    let total = 0;

    for (const item of items) {
      if (!item.id || !Number.isInteger(Number(item.qty)) || Number(item.qty) < 1) {
        return res.status(400).json({ error: "Invalid cart item." });
      }

      const product = await db
        .collection("products")
        .findOne({ id: item.id }, { projection: { _id: 0 } });
      if (!product) {
        return res.status(404).json({ error: "Product " + item.id + " not found." });
      }

      const qty = Number(item.qty);
      orderItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        qty: qty,
        image: product.image,
      });
      total += product.price * qty;
    }

    const order = {
      userId: req.user.userId,
      userEmail: req.user.email,
      items: orderItems,
      total: Number(total.toFixed(2)),
      status: "confirmed",
      createdAt: new Date(),
    };

    const result = await db.collection("orders").insertOne(order);

    res.status(201).json({
      message: "Order placed successfully",
      order: { id: result.insertedId.toString(), ...order },
    });
  });

  return router;
};
