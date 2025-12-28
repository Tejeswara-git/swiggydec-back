const jwt = require("jsonwebtoken");
const secretkey = process.env.SECRET_KEY || "fallbacksecretkey123456789";
const Vendor = require("../models/Vendor");
const dotenv = require("dotenv");
dotenv.config();
const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({ message: "token not found" });
    }
    const decodedtoken = jwt.verify(token, secretkey);
    const vendor = await Vendor.findById(decodedtoken.VendorId);
    if (!vendor) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    req.vendorId = vendor._id;
    next();
  } catch (error) {
    console.log("JWT verify error:", error.message);
    return res.status(401).json({ message: "Internal Server Error" });
  }
};
module.exports = verifyToken;
