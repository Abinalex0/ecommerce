const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");
const auth =require('../middlewares/auth')

// router.post("/", cartController.addToCart);
router.put("/:id",auth, cartController.updateCartItem);
router.delete("/clear", auth,cartController.clearCart);
router.delete("/:id",auth, cartController.deleteCartItem);



router.post("/remove", auth,cartController.removeFromCart);
router.post("/add", auth,cartController.addToCart);
router.get("/",auth, cartController.getCart);


module.exports = router;
