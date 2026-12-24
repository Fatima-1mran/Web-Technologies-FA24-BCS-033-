require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {"id": "rb2236", "name": "RB2236", "price": 184, "image": "assets/products/rb2236.jpg", "hoverImage": "assets/products/rb2236-front.jpg", "colors": "1 / 5 Colors", "polarized": false, "isNew": true, "link": "/products/rb2236"},
  {"id": "rb3791", "name": "RB3791", "price": 193, "image": "assets/products/rb3791.jpg", "hoverImage": "", "colors": "1 Color", "polarized": false, "isNew": true, "link": "#"},
  {"id": "rb2234", "name": "BRUNEL", "price": 271, "image": "assets/products/rb2234.jpg", "hoverImage": "", "colors": "1 / 8 Colors", "polarized": true, "isNew": true, "link": "#"},
  {"id": "rb3792", "name": "RB3792", "price": 206, "image": "assets/products/rb3792.jpg", "hoverImage": "", "colors": "1 / 3 Colors", "polarized": false, "isNew": true, "link": "#"},
  {"id": "rb4125", "name": "CATS 5000 CLASSIC", "price": 169, "image": "assets/products/rb4125.jpg", "hoverImage": "assets/products/rb4125-front.jpg", "colors": "1 / 6 Colors", "polarized": false, "isNew": true, "link": "#"},
  {"id": "rb8550", "name": "RB8550", "price": 185, "image": "assets/products/rb8550.jpg", "hoverImage": "", "colors": "1 Color", "polarized": false, "isNew": true, "link": "#"},
  {"id": "rb3793", "name": "RB3793", "price": 176, "image": "assets/products/rb3793.jpg", "hoverImage": "", "colors": "1 / 2 Colors", "polarized": false, "isNew": true, "link": "#"},
  {"id": "rb3774d", "name": "RB3774D", "price": 189, "image": "assets/products/rb3774d.jpg", "hoverImage": "", "colors": "1 Color", "polarized": false, "isNew": true, "link": "#"},
  {"id": "rb2236-red", "name": "RB2236", "price": 184, "image": "assets/products/rb2236-red.jpg", "hoverImage": "", "colors": "2 / 5 Colors", "polarized": false, "isNew": false, "link": "/products/rb2236"},
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(products.length + " products added to the database");
  } catch (err) {
    console.error("Seeding failed:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
