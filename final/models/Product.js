const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be below 0"],
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: ["Rectangle", "Aviator", "Oval", "Square"],
        message: "Choose a category from the list",
      },
    },
    image: String,
    description: String,
    stock: { type: Number, default: 10, min: [0, "Stock cannot be below 0"] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
