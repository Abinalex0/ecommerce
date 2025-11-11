const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const auth =require('../middlewares/auth')
router.get("/", auth,orderController.getOrderByUser);
router.get("/:id",auth,orderController.getOrderById)
router.post("/order",auth, orderController.createOrder);



router.post("/place",auth,orderController.placeOrder);
router.put("/cancel/:id",auth, orderController.cancelOrder);

module.exports = router;
