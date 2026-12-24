const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    hoverImage: { type: String, default: "" },
    colors: String,
    polarized: { type: Boolean, default: false },
    isNew: { type: Boolean, default: false },
    link: { type: String, default: "#" },
  },
  { versionKey: false, suppressReservedKeysWarning: true }
);

module.exports = mongoose.model("Product", productSchema);
