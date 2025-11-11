const bcrypt = require("bcrypt");
const adminModel = require("../models/admin");
const userModel = require("../models/user");
const productsModel = require("../models/product");
const categoryModel = require("../models/category");
const orderModel = require("../models/order");
const SALT_ROUNDS = 10;

exports.loginAdmin = async ({ email, password }) => {
  const admin = await adminModel.findOne({ email });
  if (!admin) throw new Error("Invalid email or password");

  if (!admin.password.startsWith("$2b$")) {
    const hashed = await bcrypt.hash(admin.password, SALT_ROUNDS);
    admin.password = hashed;
    await admin.save();
  }

  const match = await bcrypt.compare(password, admin.password);
  if (!match) throw new Error("Invalid email or password");

  return admin;
};

exports.listUsers = async () => {
  return await userModel.find();
};



exports.listProducts = async () => {
  return await productsModel.find().populate("category"); 
};






exports.createProduct = async ({
  id,
  name,
  price,
  description,
  stock,
  image,
  category,   
}) => {
  return await productsModel.create({
    id,
    name,
    price,
    description,
    stock,
    image,
    category,  
  });
};

exports.updateProduct = async (id, updates) => {
  const updated = await productsModel.findByIdAndUpdate(id, updates, { new: true });
  if (!updated) throw new Error("Product not found");
  return updated;
};

exports.deleteProduct = async (id) => {
  const deleted = await productsModel.findByIdAndDelete(id);
  if (!deleted) throw new Error("Product not found");
  return deleted;
};





exports.getAllCategories = async () => {
  return await categoryModel.find({}, { _id: 1,  name: 1 });
};


exports.createCategory = async (name,id) => {
  const existing = await categoryModel.findOne({ name ,id});
  if (existing) throw new Error("Category already exists");
  return await categoryModel.create({ name ,id});
};


exports.updateCategory = async (id, data) => {
  const updated = await categoryModel.findByIdAndUpdate(id, data, { new: true });
  if (!updated) throw new Error("Category not found");
  return updated;
};

exports.deleteCategory = async (id) => {
  const deleted = await categoryModel.findByIdAndDelete(id);
  if (!deleted) throw new Error("Category not found");
  return deleted;
};






exports.getAllOrders = async () => {
  try {
    return await orderModel
      .find()
      .populate("userId", "username email")
      .sort({ date: -1 });
  } catch (err) {
    console.error("Error fetching orders:", err.message);
    throw new Error("Failed to fetch orders");
  }
};



exports.updateOrderStatus = async (id, status) => {
  const updated = await orderModel.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  );
  if (!updated) throw new Error("Order not found");
  return updated;
};

exports.deleteOrder = async (id) => {
  const deleted = await orderModel.findByIdAndDelete(id);
  if (!deleted) throw new Error("Order not found");
  return deleted;
};






exports.toggleUserStatus = async (userId) => {
  try {
    const user = await userModel.findById(userId);

    if (!user) {
      return null; 
    }

    user.status = user.status === "active" ? "deactivated" : "active";
    await user.save();

    return user;
  } catch (error) {
    throw new Error("Error toggling user status");
  }
};