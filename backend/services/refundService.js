const refundModel = require("../models/refund");
const orderModel = require("../models/order");

exports.requestRefund = async (userId, orderId, reason) => {
  const order = await orderModel.findOne({ _id: orderId, userId });
  if (!order) throw new Error("Order not found or does not belong to this user");

  const existingRefund = await refundModel.findOne({ orderId });
  if (existingRefund) throw new Error("Refund already requested for this order");

  const refund = await refundModel.create({
    userId,
    orderId,
    refundAmount: order.totalAmount,
    reason,
    status: "requested"
  });

 
  order.status = "cancelled";
  await order.save();

  return refund;
};
