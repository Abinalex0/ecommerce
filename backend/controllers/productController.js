const productService = require("../services/productService");

// exports.getAllProductById = async (req, res) => {
//   try {
//     console.log("hello");
//     const { id } = req.params;
//     console.log("Received id:", id);
//     const product = await productService.getAllProductById(id);
//     res.status(200).json(product);
//     console.log(product);
//     if (!product)
//       return res.status(404).json({ message: "Products not found" });
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// const multer = require("multer");
// const productService = require("../services/productService");

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/"); 
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + "-" + file.originalname); 
//   },
// });

// const upload = multer({ storage: storage });
// exports.upload = upload.single("image");

exports.getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// exports.getAllProductById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const product = await productService.getAllProductById(id);
//     if (!product) {
//       return res.status(404).json({ message: "Product not found" });
//     }
//     res.status(200).json(product);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
exports.getAllProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productService.getAllProductById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).json({ message: "Server error" });
  }
};



exports.getProducts = async (req, res) => {
  try {
    const search = req.query.search || "";
    const category = req.query.category || "All";

    const products = await productService.getProducts(search, category);

    res.json({ products });
  } catch (error) {
    console.error(" getProducts error:", error);
    res.status(500).json({ message: error.message });
  }
};