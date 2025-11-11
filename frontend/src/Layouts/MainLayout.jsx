import React from "react";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import Hero from "../Pages/Hero";
import { Outlet } from "react-router-dom";
import ProductCard from "../Components/ProductCard";

const MainLayout = () => {
  return (
    <>
      <Nav />

      <main className="min-h-screen">
        <Outlet />
      </main>
     
      <Footer />
    </>
  );
};

export default MainLayout;
