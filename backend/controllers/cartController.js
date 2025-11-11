const cartService = require("../services/cartService");

// exports.addToCart = async (req, res) => {
//   try {
//     const userId = req.session.userId;
//     if (!userId) return res.status(401).json({ message: "invalid user" });

//     const { productId, quantity } = req.body;
//     if (!productId)
//       return res.status(400).json({ message: "productId is required" });
//     const item = await cartService.addToCart(userId, productId, quantity || 1);
//     res.status(201).json({ message: "Item added to cart", item });
//   } catch (err) {
//     console.error(err);
//     res.status(400).json({ message: err.message });
//   }
// };

exports.updateCartItem = async (req, res) => {
  try {
    const { id: productId } = req.params;
    const { quantity } = req.body;
    const userId = req.session.userId;
    if (!quantity) {
      return res.status(400).json({ message: "Quantity is required" });
    }

    const updatedCartItem = await cartService.updateCartItem(
      userId,
      productId,
      quantity
    );
    res.status(200).json({
      message: "Cart item updated successfully",
      cartItem: updatedCartItem,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteCartItem = async (req, res) => {
  try {
    const { id: productId } = req.params;
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ message: "Invalid user" });

    const deletedItem = await cartService.deleteCartItem(userId, productId);

    res.status(200).json({
      message: "Cart Item Removed Successfully",
      removedItem: deletedItem,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
exports.clearCart = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ message: "Invalid user" });

    const result = await cartService.clearCart(userId);
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// exports.addOrder = async (req, res) => {
//   try {
//     const userId = req.session.userId;
//     if (!userId) return res.status(401).json({ message: "Invalid user" });

//     const { orderId, productId, quantity,status } = req.body;
//     if (!productId)
//       return res.status(400).json({ message: "productId required" });

//     const order = await cartService.addOrder(
//       userId,
//       orderId,
//       productId,
//       quantity || 1,
//       status
//     );
//     res.status(201).json({ message: "Order placed", order });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };



// // 🛒 Add to Cart
// exports.addToCart = async (req, res) => {
//   try {
//     const { userId, productId, name, price, image } = req.body;
//     const cart = await cartService.addToCart({ userId, productId, name, price, image });
//     res.status(200).json({ message: "Added to cart", cart });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

// // 🧾 Get Cart
// exports.getCart = async (req, res) => {
//   try {
//     const cart = await cartService.getCartByUser(req.params.userId);
//     if (!cart) return res.status(404).json({ message: "Cart is empty" });
//     res.json(cart);
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
exports.addToCart = async (req, res) => {
  try {
    const userId = req.session.userId;

    console.log("session user:", req.session);

    if (!userId) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const { productId, name, price, image } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "productId required" });
    }

    const cart = await cartService.addToCart({
      userId,
      productId,
      name,
      price,
      image
    });

    res.status(200).json({
      message: "Added to cart",
      cart
    });

  } catch (err) {
    console.error("Cart Error: ", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.getCart = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ message: "Not logged in" });

    const cart = await cartService.getCartByUser(userId);
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
exports.removeFromCart = async (req, res) => {
  try {
    const userId = req.session.userId;
    const { productId } = req.body;

    if (!userId) return res.status(401).json({ message: "Not logged in" });
    if (!productId) return res.status(400).json({ message: "productId required" });

    const cart = await cartService.removeFromCart({ userId, productId });

    res.json({
      message: "Item updated",
      cart
    });

  } catch (err) {
    console.error("Remove Cart Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

