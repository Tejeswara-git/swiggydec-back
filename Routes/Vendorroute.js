const express = require("express");
const router = express.Router();
const vendorcontroller = require("../Controllers/Vendorcontroller");

router.post("/vendorregister", vendorcontroller.registervendor);
router.post("/vendorlogin", vendorcontroller.loginvendor);
router.get("/allvendors", vendorcontroller.allvendors);
router.get("/singlevendor/:id", vendorcontroller.getsinglevendor);

module.exports = router;
