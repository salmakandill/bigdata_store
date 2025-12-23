const express = require("express");
const mongoose = require("mongoose");

const Product = require("./models/Product");
const User = require("./models/User");
const Order = require("./models/Order");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/bigdata_store")
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(3000, () => {
      console.log("Server running on port 3000");
    });
  })
  .catch(err => console.log(err));

/* ===== ROUTES ===== */

app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.post("/orders", async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.json(order);
});
