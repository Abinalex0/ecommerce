const orderService = require("../services/orderService");
const User = require("../models/user"); 


exports.getOrderByUser = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ message: "Invalid user" });

    const orders = await orderService.getOrderByUser(userId);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const userId = req.session.userId;
    const { id } = req.params;
    if (!userId) return res.status(401).json({ message: "Unauthorized user" });
    const ordersById = await orderService.getOrderById(userId, id);
    res.json(ordersById);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const userId = req.session.userId;
    
    if (!userId) return res.status(401).json({ message: "Invalid user" });

    const order = await orderService.createOrder(userId);
    res.status(201).json({ message: "Order placed successfully", order });
  } catch (err) {
    console.error("Order creation failed:", err.message);
    res.status(400).json({ message: err.message });
  }
};



exports.placeOrder = async (req, res) => {
  try {
    const userId = req.session.userId;
    console.log("🧠 Received request to place order, session userId:", userId);

    if (!userId) return res.status(401).json({ message: "Not logged in" });

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const order = await orderService.placeOrder(userId, user.name);
    res.status(200).json({
      message: "Order placed successfully",
      order,
    });
  } catch (err) {
    console.error("❌ Error in placeOrder:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};



exports.cancelOrder = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ message: "Not logged in" });

    const { id } = req.params;

    const order = await orderService.cancelOrder(userId, id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    res.json({ message: "Order cancelled", order });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};



