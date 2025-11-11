const mongoose = require("mongoose");
require("dotenv").config(); 
async function connectDB() {
  try {
    // await mongoose.connect("mongodb://127.0.0.1:27017/Ecommercee");
    //  await mongoose.connect("mongodb+srv://abin2002:<db_password>@cluster0.xsgoe5z.mongodb.net/Ecommercee");
    // await mongoose.connect("mongodb+srv://abin2002:abin8129@cluster0.xsgoe5z.mongodb.net/Ecommercee?retryWrites=true&w=majority");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connected to MongoDB");
  } catch (err) {
    console.log("could not connect", err);
  }
}
connectDB();

module.exports = connectDB;
