// const mongoose = require("mongoose");
// const orderSchema = new mongoose.Schema({
//   userId: String,
//   orderId: String,
//   productId: String,
//   quantity: Number,
//    totalAmount:Number,
//   status: {
//     type: String,
//     enum: ["pending", "shipped", "delivered", "cancelled"],
//     default: "pending",
   
//   },
// });

// const orderModel = mongoose.model("order", orderSchema);
// module.exports = orderModel;
// const mongoose = require("mongoose");

// const orderSchema = new mongoose.Schema(
//   {
//     userId: String,

//     // Each order can have multiple products
//     items: [
//       {
//         productId: String,
//         productName: String,
//         quantity: Number,
//         price: Number, // optional but useful for order summary
//       },
//     ],

//     totalAmount: Number,

//     status: {
//       type: String,
//       enum: ["pending", "shipped", "delivered", "cancelled"],
//       default: "pending",
//     },

//     createdAt: {
//       type: Date,
//       default: Date.now,
//     },
//   },
//   { timestamps: true } // also automatically adds createdAt & updatedAt
// );

// const orderModel = mongoose.model("order", orderSchema);
// module.exports = orderModel;









// const mongoose = require("mongoose");

// const orderSchema = new mongoose.Schema({
//   userId: String,
//   name:String,
//   items: Array,
//   totalAmount: Number,
//   status: { type: String, default: "Pending" },
//   date: { type: Date, default: Date.now }
// });

// module.exports = mongoose.model("Order", orderSchema);





const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users", //   links each order to the User collection
    required: true,
  },
  name: String, 
  items: [
    {
      productId: String,
      name: String,
      quantity: Number,
      price: Number,
    },
  ],
  totalAmount: Number,
  status: { type: String, default: "Pending" },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Order", orderSchema);
