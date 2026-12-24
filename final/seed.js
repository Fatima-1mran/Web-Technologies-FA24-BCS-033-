require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    name: "RB2236",
    price: 184,
    category: "Rectangle",
    image: "/assets/products/rb2236.jpg",
    stock: 12,
    description: "Slim rectangular frame in polished Havana with dark grey lenses.",
  },
  {
    name: "RB3791",
    price: 193,
    category: "Aviator",
    image: "/assets/products/rb3791.jpg",
    stock: 3,
    description: "Lightweight black aviator with a double bridge and grey lenses.",
  },
  {
    name: "Brunel",
    price: 271,
    category: "Rectangle",
    image: "/assets/products/rb2234.jpg",
    stock: 8,
    description: "Bold black rectangular frame with polarized dark lenses.",
  },
  {
    name: "RB3792",
    price: 206,
    category: "Oval",
    image: "/assets/products/rb3792.jpg",
    stock: 0,
    description: "Rimless gold frame with soft brown gradient lenses.",
  },
  {
    name: "Cats 5000 Classic",
    price: 169,
    category: "Aviator",
    image: "/assets/products/rb4125.jpg",
    stock: 15,
    description: "The classic black pilot shape with warm orange lenses.",
  },
  {
    name: "RB8550",
    price: 185,
    category: "Square",
    image: "/assets/products/rb8550.jpg",
    stock: 5,
    description: "Thin silver square frame with blue lenses.",
  },
  {
    name: "RB3793",
    price: 176,
    category: "Aviator",
    image: "/assets/products/rb3793.jpg",
    stock: 2,
    description: "Black metal pilot frame with green lenses.",
  },
  {
    name: "RB3774D",
    price: 189,
    category: "Oval",
    image: "/assets/products/rb3774d.jpg",
    stock: 20,
    description: "Gold oval metal frame with light brown lenses.",
  },
  {
    name: "RB2236 Red",
    price: 184,
    category: "Rectangle",
    image: "/assets/products/rb2236-red.jpg",
    stock: 4,
    description: "The RB2236 shape in deep red with grey gradient lenses.",
  },
  {
    name: "RB2236 Black",
    price: 184,
    category: "Rectangle",
    image: "/assets/products/rb2236-black.jpg",
    stock: 0,
    description: "The RB2236 shape in black with green lenses.",
  },
  {
    name: "RB2236 Cream",
    price: 184,
    category: "Rectangle",
    image: "/assets/products/rb2236-cream.jpg",
    stock: 10,
    description: "The RB2236 shape in cream with light brown lenses.",
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(products.length + " products added");
  } catch (err) {
    console.error("Seeding failed: " + err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
