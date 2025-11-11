const bcrypt = require("bcrypt");
const userModel = require("../models/user");
const SALT_ROUNDS = 10;

exports.registerUser = async ({ username, email, password }) => {
  const existingUser = await userModel.findOne({
    $or: [{ email }, { username }],
  });
  if (existingUser) throw new Error("User already exists");

  const hashed = await bcrypt.hash(password, SALT_ROUNDS);
  const user = new userModel({ username, email, password: hashed });
  await user.save();
  return user;
};

exports.loginUser = async ({ email, password }) => {
  const user = await userModel.findOne({ email });
  if (!user) throw new Error("Invalid email or password");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid email or password");

  return user;
};
