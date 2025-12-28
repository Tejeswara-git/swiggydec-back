const mongoose = require("mongoose");
const Product = require("./Product");

const Firmschema = new mongoose.Schema({
  FirmName: {
    type: String,
    required: true,
    unique: true,
  },
  Area: {
    type: String,
    required: true,
  },
  Category: {
    type: [
      {
        type: String,
        enum: ["veg", "non-veg"],
      },
    ],
  },
  region: {
    type: [
      {
        type: String,
        enum: ["north-indian", "south-indian", "chinese", "bakery"],
      },
    ],
  },
  image: {
    type: String,
  },

  Vendor: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
    },
  ],
  products: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
    },
  ],
});
const Firm = mongoose.model("Firm", Firmschema);
module.exports = Firm;
