
import React from "react";
import { useNavigate } from "react-router-dom";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const ProductCard = ({ product }) => {
   const navigate = useNavigate();
  if (!product) return null; 
console.log("Product data:", product);
  return (
     <div
      className="border p-4 rounded-lg shadow-md cursor-pointer text-center"
      onClick={() => navigate(`/product/${product._id}`)} 
    >

      {product.image && (
        <img
          src={`${API_BASE_URL}${product.image}`}
          alt={product.name}
          className="w-40 h-40 object-cover mx-auto"
        />
      )}

      <h2 className="text-lg font-semibold mt-3">{product.name}</h2>
      <p className="text-gray-600">₹{product.price}</p>
      {/* <p className="text-sm text-gray-500">{product.description}</p> */}

      {/* <button className="mt-3 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Add to Cart
      </button> */}
    </div>
  );
};

export default ProductCard;



