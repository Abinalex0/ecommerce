const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const auth =require('../middlewares/auth')

// router.get("/", productController.getAllProducts);

router.get("/", productController.getProducts);
router.get("/:id", productController.getAllProductById);


// router.post("/add", productController.upload, productController.addProduct);
module.exports = router;
