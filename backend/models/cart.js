// const mongoose = require("mongoose");

// const cartSchema = new mongoose.Schema({
//   userId: String,
//   items:[{productId: String,
//   quantity: Number}],


// });
// const cartModel = mongoose.model("cart", cartSchema);
// module.exports = cartModel;



const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [
    {
     productId: { type: mongoose.Schema.Types.ObjectId, ref: "products" },

      name: String,
      price: Number,
      quantity: { type: Number, default: 1 },
      image: String,
    },
  ],
  totalAmount: { type: Number, default: 0 },
});

module.exports = mongoose.model("Cart", cartSchema);
