const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  status: { type: String, enum: ["active", "deactivated"], default: "active" },
});

const userModel = mongoose.model("Users", userSchema);

module.exports = userModel;
