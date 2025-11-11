const orderModel=require('../models/order')
const cartModel=require('../models/cart')

const productsModel=require('../models/product')

exports.getOrderByUser=async(userId)=>{
    return await orderModel.find({userId})
}
exports.getOrderById=async(userId,orderId)=>{
    return await orderModel.find({orderId,userId})
}





exports.createOrder = async (userId) => {
  const cart = await cartModel.findOne({ userId });
  if (!cart || cart.items.length === 0) throw new Error("Cart is empty");

  const orderItems = [];
  let total = 0;

  for (const item of cart.items) {
    const product = await productsModel.findById(item.productId);
    if (!product) throw new Error(`Product not found: ${item.productId}`);

    if (product.stock < item.quantity) {
      throw new Error(`Not enough stock for ${product.name}`);
    }

    product.stock -= item.quantity;
    await product.save();

    orderItems.push({
      productId: product._id,
      productName: product.name,
      quantity: item.quantity,
      price: product.price,
    });

    total += product.price * item.quantity;
  }

  const order = await orderModel.create({
    userId,
    items: orderItems,
    totalAmount: total,
    status: "Pending",
    date: new Date(),
  });

  cart.items = [];
  await cart.save();

  return order;
};
exports.placeOrder = async (userId, name) => {
  const cart = await cartModel.findOne({ userId });
  if (!cart || cart.items.length === 0) {
    throw new Error("Cart is empty");
  }

  const orderItems = [];
  let total = 0;

  for (const item of cart.items) {
    const product = await productsModel.findById(item.productId);
    if (!product) throw new Error(`Product not found: ${item.productId}`);

    if (product.stock < item.quantity) {
      throw new Error(`Not enough stock for ${product.name}`);
    }

    product.stock -= item.quantity;
    await product.save();

    orderItems.push({
      productId: product._id,
      productName: product.name,
      quantity: item.quantity,
      price: product.price,
    });

    total += product.price * item.quantity;
  }

  const newOrder = await orderModel.create({
    userId,
    name,
    items: orderItems,
    totalAmount: total,
    status: "Placed",
    date: new Date(),
  });

  cart.items = [];
  await cart.save();

  return newOrder;
};





exports.cancelOrder = async (userId, orderId) => {
  const order = await orderModel.findOne({ _id: orderId, userId });

  if (!order) return null;

  if (order.status === "Cancelled") {
    throw new Error("Order already cancelled");
  }

  order.status = "Cancelled";
  await order.save();

  return order;
};





