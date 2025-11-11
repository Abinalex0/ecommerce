const mongoose = require("mongoose");
const categorySchema = new mongoose.Schema(
  
  {id:String, name: String },

  { collection: "category" }
);
const categoryModel = mongoose.model("category", categorySchema);
module.exports = categoryModel;
