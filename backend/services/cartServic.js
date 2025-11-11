const cartModel = require("../models/cart");
const orderModel = require("../models/order");
const productsModel=require("../models/product")

exports.addToCart = async (userId, productId, quantity = 1) => {


  
  
 const product = await productsModel.findOne({ id:productId});
  if (!product) throw new Error("Product not found");
  let cartItem = await cartModel.findOne({ userId, productId });
  if (cartItem) {
    cartItem.quantity += quantity;
    return await cartItem.save();
  }
  return await cartModel.create({ userId, productId, quantity });
}




exports.updateCartItem = async (userId, productId, quantity) => {
  if (quantity <= 0) {
    throw new Error("Quantity must be greater than 0");
  }

  const updatedCartItem = await cartModel.findOneAndUpdate(
    { userId, productId },
    { quantity },
    { new: true }
  );
  if (!updatedCartItem) {
    throw new Error("Product not found");
  }
  return updatedCartItem;
};

exports.deleteCartItem = async (userId, productId) => {
  const deleted = await cartModel.findOneAndDelete({ userId, productId });
  if (!deleted) {
    throw new Error("Cart item not found");
  }
  return deleted;
};

exports.addOrder = async (userId,orderId, productId, quantity,status) => {
  const orders = await orderModel.create({ userId, orderId,productId, quantity ,status});
  return orders;
};
