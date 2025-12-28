const Product = require("../models/Product");
const multer = require("multer");
const path = require("path");
const Firm = require("../models/Firm");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // folder must exist
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

const addProductHandler = async (req, res) => {
  try {
    const { ProductName, Price, Category, Description, BestSeller } = req.body;
    const image = req.file ? req.file.filename : undefined;
    const firmid = req.params.firmId;
    const firm = await Firm.findById(firmid);
    if (!firm) {
      return res.status(404).json({ message: "Firm not found" });
    }

    const product = new Product({
      ProductName,
      Price,
      Category,
      Description,
      BestSeller,
      Image: image,
      Firm: firmid,
    });

    const savedproduct = await product.save();
    firm.products.push(savedproduct);
    await firm.save();
    res
      .status(200)
      .json({ message: "Product added successfully", savedproduct });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getproducts = async (req, res) => {
  try {
    const firmid = req.params.firmId;
    const firm = await Firm.findById(firmid);
    if (!firm) {
      return res.status(404).json({ message: "Firm not found" });
    }
    const firmName = firm.FirmName;
    console.log(firmName);

    const products = await Product.find({ Firm: firmid });
    if (products.length === 0) {
      return res.status(404).json({ message: "No products found" });
    }
    res.status(200).json({ products, firmName });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

const deleteproduct = async (req, res) => {
  try {
    const productId = req.params.productId;
    const product = await Product.findByIdAndDelete(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  addproduct: [upload.single("image"), addProductHandler],
  deleteproduct,
  getproducts,
};
