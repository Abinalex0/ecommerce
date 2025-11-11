const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  stock: Number,
  image: String,
  category: {
    type: String,
    required: true
  }
});

const productsModel = mongoose.model("products", productSchema);
module.exports = productsModel;
