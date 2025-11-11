const categoryModel = require("../models/category");

exports.getAllCategories = async () => {
  return await categoryModel.find({}, { _id: 1,id:1, name: 1 });
};
