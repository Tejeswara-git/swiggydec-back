const Firm = require("../models/Firm");
const Product = require("../models/Product");
const Vendor = require("../models/Vendor");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

const addFirmHandler = async (req, res) => {
  try {
    const image = req.file ? req.file.filename : undefined;
    const { FirmName, Area, Category, Region, offer } = req.body;
    const vendor = await Vendor.findById(req.vendorId);

    if (!vendor) {
      return res.status(401).json({ message: "no vendor found" });
    }
    if (vendor.firm.length > 0) {
      return res.status(401).json({ message: "vendor already has a firm" });
    }
    const newfirm = new Firm({
      FirmName,
      Area,
      region: Region,
      Category,
      image,
      offer,
      Vendor: req.vendorId,
    });
    const savedfirm = await newfirm.save();
    vendor.firm.push(savedfirm);
    await vendor.save();
    console.log(savedfirm);
    const firmid = savedfirm._id;
    console.log(firmid);
    const firmName = savedfirm.FirmName;
    console.log(firmName);
    res.status(200).json({
      message: "Firm added successfully",
      FirmId: firmid,
      FirmName: firmName,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deletefirm = async (req, res) => {
  try {
    const firmId = req.params.id;
    const firm = await Firm.findByIdAndDelete(firmId);
    if (!firm) {
      return res.status(404).json({ message: "Firm not found" });
    }
    res.status(200).json({ message: "Firm deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};
const getfirms = async (req, res) => {
  try {
    const firmid = req.params.id;
    const firm = await Firm.findById(firmid).populate("products");
    if (!firm) {
      return res.status(404).json({ message: "Firm not found" });
    }
    res.status(200).json({ firm });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  addfirm: [upload.single("image"), addFirmHandler],
  deletefirm,
  getfirms,
};
