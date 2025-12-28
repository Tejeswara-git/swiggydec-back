const express = require("express");
const productcontroller = require("../Controllers/Productcontroller");
const verifytoken = require("../middlewares/verifytoken");
const path = require("path");

const router = express.Router();

router.post("/addproduct/:firmId", verifytoken, productcontroller.addproduct);
router.delete("/deleteproduct/:productId", productcontroller.deleteproduct);
router.get("/getallproducts/:firmId", productcontroller.getproducts);

router.get("/uploads/:imageName", (req, res) => {
  const imageName = req.params.imageName;
  res.setHeader("Content-Type", "image/jpeg");
  res.sendFile(path.join(__dirname, "..", "uploads", imageName));
});

module.exports = router;
