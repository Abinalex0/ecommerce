const productsModel = require("../models/product");

// exports.getAllProducts = async () => {
//   return await productsModel.find(
//     {},
   
//     { _id: 0, id: 1, name: 1, price: 1, image: 1 }
//   );
// };

exports.getAllProducts = async () => {
  return await productsModel.find({});
};


// exports.getAllProductById = async (id) => {
//   return await productsModel.find(
//     { id },
//     { _id: 0, id: 1, name: 1, description: 1, price: 1, stock: 1 }
//   );
// };
// ``;
// exports.getAllProductById = async (id) => {
//   return await productsModel.findOne(
//     { id },
//     { _id: 0, id: 1, name: 1, description: 1, price: 1, stock: 1, image: 1 }
//   );
// };

exports.getAllProductById = async (id) => {
  return await productsModel.findById(id);
};

// exports.addProduct = async (productData) => {
//   const newProduct = new productsModel(productData);
//   return await newProduct.save();
// };













exports.getProducts = async (search = "", category = "All") => {
  try {
    const filter = {};

    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    if (category !== "All") {
      filter.category = category;
    }

    console.log(" Product Query Filter:", filter);

    const products = await productsModel.find(filter);
    return products;
  } catch (error) {
    throw new Error("Error fetching products from database");
  }
};
