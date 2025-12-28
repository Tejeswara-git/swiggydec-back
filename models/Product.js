const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  ProductName: {
    type: String,
    required: true,
    unique: true,
  },
  Price: {
    type: Number,
    required: true,
  },
  Category: {
    type: [
      {
        type: String,
        enum: ["veg", "nonveg"],
      },
    ],
  },
  Description: {
    type: String,
    required: true,
  },
  BestSeller: {
    type: Boolean,
    default: false,
  },
  Image: {
    type: String,
    required: true,
  },
  Firm: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Firm",
  },
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
