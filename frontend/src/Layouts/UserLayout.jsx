import { Outlet } from "react-router-dom";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import ProductCard from "../Components/ProductCard";

export default function UserLayout() {
  return (
    <>
      {/* <Navbar />
      <Outlet /> */}

         <Nav />
      
            <main className="min-h-screen">
              <Outlet />
            </main>
            {/* <ProductCard /> */}
            {/* <Footer /> */}
    </>
  );
}
