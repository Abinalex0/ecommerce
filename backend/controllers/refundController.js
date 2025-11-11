const refundService = require("../services/refundService");

exports.requestRefund = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ message: "Invalid user" });

    const { orderId, reason } = req.body;
    if (!orderId) return res.status(400).json({ message: "Order ID required" });

    const refund = await refundService.requestRefund(userId, orderId, reason);
    res.status(201).json({ message: "Refund requested successfully", refund });
  } catch (err) {
    console.error("Refund request failed:", err.message);
    res.status(400).json({ message: err.message });
  }
};
