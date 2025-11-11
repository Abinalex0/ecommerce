const mongoose = require("mongoose");

const refundSchema = new mongoose.Schema({
  userId: String,
  orderId: String,
  refundAmount: Number,
  reason: String,
  status: {
    type: String,
    enum: ["requested", "approved", "rejected", "refunded"],
    default: "requested"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const refundModel = mongoose.model("refund", refundSchema);
module.exports = refundModel;
