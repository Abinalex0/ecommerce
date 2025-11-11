const adminService = require("../services/adminService");


// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const admin = await adminService.loginAdmin({ email, password });

//     req.session.adminId = admin._id;
//     res.json({ message: "Admin login successful" });
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await adminService.loginAdmin({ email, password });

    req.session.adminId = admin._id;
    req.session.role = "admin";
    req.session.username = admin.username;

    res.cookie("admin.sid", req.sessionID, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    res.json({ message: "Admin login successful" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};




exports.listUsers = async (req, res) => {
  try {
    const users = await adminService.listUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// exports.listProducts = async (req, res) => {
//   try {
//     const products = await adminService.listProducts();
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

exports.listProducts = async (req, res) => {
  try {
    const products = await adminService.listProducts();
    res.status(200).json({ products }); // ✅ now frontend gets { products: [...] }
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


// exports.createProduct = async (req, res) => {
//   try {
//     const { id, name, price, description, stock } = req.body;
//         const image = req.file ? `/uploads/${req.file.filename}` : null;
//     const newProduct = await adminService.createProduct({
//       id,
//       name,
//       price,
//       description,
//       stock,
//       image,
//     });
//     res.status(201).json({ message: "product created", newProduct });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

exports.createProduct = async (req, res) => {
  try {
    const { id, name, price, description, stock, category } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    if (!category) {
      return res.status(400).json({ message: "Category is required" });
    }

    const newProduct = await adminService.createProduct({
      id,
      name,
      price,
      description,
      stock,
      category,
      image,
    });

    res.status(201).json({ message: "Product created", product: newProduct });
  } catch (err) {
    console.error("❌ Backend error adding product:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await adminService.updateProduct(id, req.body);
    res.status(200).json({ message: "Product updated", product: updated });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await adminService.deleteProduct(id);
    res.status(200).json({ message: "Product Deleted", product: deleted });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// exports.getAllCategories = async (req, res) => {
//   try {
//     const categories = await adminService.getAllCategories();
//     res.json(categories);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };

exports.createCategory = async (req, res) => {
  try {
    const { name, id } = req.body;

    if (!name) return res.status(400).json({ message: "Name is required" });
    const category = await adminService.createCategory(name, id);
    res
      .status(201)
      .json({ message: "Category created successfully", category });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await adminService.updateCategory(id, req.body);

    res.status(200).json({
      message: "Category updated",
      category: updated,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await adminService.deleteCategory(id);

    if (!deleted) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json({
      message: "Category deleted",
      category: deleted,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// exports.updateCategory = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updated = await adminService.updateCategory(id, req.body);
//     res.status(200).json({ message: "Product updated", product: updated });
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };
// exports.deleteCategory = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deleted = await adminService.deleteCategory(id);
//     res.status(200).json({ message: "Category deleted" });
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await adminService.getAllOrders();
    console.log("✅ Orders fetched:", orders.length);

    res.status(200).json({ message: "All orders retrieved", orders });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedOrder = await adminService.updateOrderStatus(id, status);
    res
      .status(200)
      .json({ message: "Order status updated", order: updatedOrder });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedOrder = await adminService.deleteOrder(id);
    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// exports.addProduct = async (req, res) => {
//   try {
//     const { id, name, price, description, stock, category } = req.body;
//     const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

//     const newProduct = await productService.addProduct({
//       id,
//       name,
//       price,
//       description,
//       stock,
//       category,     // ✅ add this
//       image: imagePath,
//     });

//     res.status(201).json({ message: "Product added successfully", product: newProduct });
//   } catch (err) {
//     console.error("❌ Backend error adding product:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await adminService.getAllCategories();

    res.status(200).json({
      success: true,
      categories,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





exports.toggleUserStatus = async (req, res) => {
  try {
    const userId = req.params.id;
    const user = await adminService.toggleUserStatus(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: `User ${user.status}`,
      status: user.status,
    });
  } catch (error) {
    console.error("❌ Error toggling user status:", error);
    res.status(500).json({
      message: "Server error updating user status",
    });
  }
};




exports.logout = async (req, res) => {
  try {
    req.session.destroy((err) => {
      if (err) {
        console.error("Error destroying session:", err);
        return res.status(500).json({ message: "Failed to logout" });
      }

      res.clearCookie("connect.sid", {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
      });

      return res.json({ success: true, message: "Admin logged out successfully" });
    });
  } catch (error) {
    console.error("Admin logout error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
