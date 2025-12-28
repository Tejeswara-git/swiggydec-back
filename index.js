const vendorrouter = require("./Routes/Vendorroute");

const firmrouter = require("./Routes/Firmroute");

const productrouter = require("./Routes/Productroute");

const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());
const PORT = process.env.PORT || 3000;

const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/vendor", vendorrouter);

app.use("/firm", firmrouter);

app.use("/product", productrouter);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
