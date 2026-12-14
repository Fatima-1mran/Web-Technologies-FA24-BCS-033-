const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const products = [
  { id: 1, name: "Laptop", price: 150000 },
  { id: 2, name: "Mouse", price: 1500 },
  { id: 3, name: "Keyboard", price: 3500 },
  { id: 4, name: "Monitor", price: 40000 },
  { id: 5, name: "Headphones", price: 6000 },
  { id: 6, name: "Webcam", price: 8000 }
];

app.get("/api/products", function (req, res) {
  res.status(200).json(products);
});

app.listen(3000, function () {
  console.log("Server running on http://localhost:3000");
});
