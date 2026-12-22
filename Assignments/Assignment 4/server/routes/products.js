const { Router } = require("express");

module.exports = function productsRoutes(db) {
  const router = Router();

  // GET /api/products — list all products from the database (200)
  router.get("/", async function (req, res) {
    const products = await db
      .collection("products")
      .find({}, { projection: { _id: 0 } })
      .toArray();
    res.status(200).json(products);
  });

  // GET /api/products/:id — a single product's details (200 or 404)
  router.get("/:id", async function (req, res) {
    const product = await db
      .collection("products")
      .findOne({ id: req.params.id }, { projection: { _id: 0 } });
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.status(200).json(product);
  });

  return router;
};
