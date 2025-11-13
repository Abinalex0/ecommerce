// const express = require("express");
// const session = require("express-session");
// require("dotenv").config();
// const connectDB = require("./db");
// const MongoStore = require("connect-mongo");
// const cors = require("cors");

// const userRoutes = require("./routes/userRoutes");
// const adminRoutes = require("./routes/adminRoutes");
// const productRoutes = require("./routes/productRoutes");
// const categoryRoutes = require("./routes/categoryRoutes");
// const cartRoutes = require("./routes/cartRoutes");
// const orderRoutes = require("./routes/orderRoutes");
// const refundRoutes = require("./routes/refundRoutes");

// const app = express();
// const PORT = process.env.PORT || 5000;

// connectDB();

// app.use(
//   cors({
//     origin: "http://localhost:5173", 
//     credentials: true,               
//     methods: ["GET", "POST", "PUT", "DELETE"],
//   })
// );

// app.use(express.json());
// app.use("/uploads", express.static("uploads"));

// app.use(
//   session({
//     secret: process.env.SESSION_SECRET || "supersecretkey",
//     resave: false,
//     saveUninitialized: false,
//     store: MongoStore.create({
//       mongoUrl: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/myDatabase",
//       collectionName: "sessions",
//       ttl: 14 * 24 * 60 * 60, 
//       autoRemove: "native",
//     }),
//     cookie: {
//       httpOnly: true,  
//       secure: false,  
//       maxAge: 1000 * 60 * 60 * 24,
//     },
//   })
// );

// app.use("/users", userRoutes);
// app.use("/admin", adminRoutes);
// app.use("/products", productRoutes);
// app.use("/categories", categoryRoutes);
// app.use("/cart", cartRoutes);
// app.use("/orders", orderRoutes);
// app.use("/refunds", refundRoutes);

// // app.get("/", (req, res) => {
// //   res.send("✅ Backend server is running...");
// // });

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });





const express = require("express");
const session = require("express-session");
const cors = require("cors");
const MongoStore = require("connect-mongo");
const connectDB = require("./db");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const refundRoutes = require("./routes/refundRoutes");

const app = express();

connectDB();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "fallback_secret_key",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: "sessions",
      ttl: 14 * 24 * 60 * 60, 
    }),
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // only true in HTTPS
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 1000 * 60 * 60 * 24, 
    },
  })
);

// app.use("/users", userRoutes);
// app.use("/admin", adminRoutes);
// app.use("/products", productRoutes);
// app.use("/categories", categoryRoutes);
// app.use("/cart", cartRoutes);
// app.use("/orders", orderRoutes);
// app.use("/refunds", refundRoutes);

app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/refunds", refundRoutes);


app.get("/", (req, res) => {
  res.send("✅ Backend server is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
