const express = require("express");
const Firmcontroller = require("../Controllers/Firmcontroller");
const verifytoken = require("../middlewares/verifytoken");
const path = require("path");

const router = express.Router();

router.post("/addfirm", verifytoken, Firmcontroller.addfirm);
router.delete("/deletefirm/:id", Firmcontroller.deletefirm);
router.get("/getfirms/:id", Firmcontroller.getfirms);

router.get("/uploads/:imageName", (req, res) => {
  const imageName = req.params.imageName;
  res.setHeader("Content-Type", "image/jpeg");
  res.sendFile(path.join(__dirname, "..", "uploads", imageName));
});

module.exports = router;
