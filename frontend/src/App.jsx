import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./Layouts/MainLayout";
import AdminLayout from "./Layouts/AdminLayout";

import Home from "./Pages/User/Home";
import Login from "./Pages/User/Login";
import Signup from "./Pages/User/Signup";
import Cart from "./Pages/User/Cart";
import Orders from "./Pages/User/Orders";
import ProductDetail from "./Pages/ProductDetail";
import ProductList from "./Pages/ProductList";

import AdminLogin from "./Pages/Admin/AdminLogin";
import AdminDashboard from "./Pages/Admin/AdminDashboard";
import AdminProducts from "./Pages/Admin/AdminProduct";
import AddProduct from "./Pages/Admin/AddProduct";
import AdminOrders from "./Pages/Admin/AdminOrders";
import AdminCategories from "./Pages/Admin/AdminCategories";
import Users from "./Pages/Admin/Users";

import AdminProtectedRoute from "./Pages/Admin/AdminRoutes";


import  NotFound from  "./Pages/Page404"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<ProductList />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="cart" element={<Cart />} />
          <Route path="orders" element={<Orders />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="users" element={<Users />} />
          <Route path="orders" element={<AdminOrders />} />



        </Route>


        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
