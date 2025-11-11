const categoryService = require("../services/categoryService");

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await categoryService.getAllCategories();

    const names = categories.map((cat) => cat.name);

    // res.json(categories);
    res.json(names);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
