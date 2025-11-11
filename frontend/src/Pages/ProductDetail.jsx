
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
         const res = await axios.get(`${API_BASE_URL}/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(" Error fetching product:", err);
        setError("Failed to load product. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await axios.post(
        `${API_BASE_URL}/cart/add`,
        {
          productId: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
        },
        { withCredentials: true }
      );

      setMessage(" Added to cart successfully!");
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login");
      } else {
        console.error(" Error adding to cart:", err);
        setMessage(" Something went wrong. Try again later.");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600 text-lg animate-pulse">Loading product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-600 text-lg">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-20 p-6 flex flex-col md:flex-row gap-10 bg-white shadow rounded-2xl">
      <div className="flex-1">
        <img
          src={`${API_BASE_URL}${product.image}`}
          alt={product.name}
          className="w-full h-[510px] object-cover rounded-xl shadow-sm"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-3 text-gray-800">
            {product.name}
          </h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-2xl font-semibold text-green-700 mb-6">
            ₹{product.price}
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Stock available:{" "}
            <span
              className={`font-semibold ${
                product.stock > 5 ? "text-green-600" : "text-orange-500"
              }`}
            >
              {product.stock}
            </span>
          </p>

          {product.stock > 0 ? (
            <button
              onClick={handleAddToCart}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
            >
              🛒 Add to Cart
            </button>
          ) : (
            <button
              disabled
              className="bg-gray-400 text-white px-6 py-3 rounded-lg cursor-not-allowed"
            >
              Out of Stock
            </button>
          )}
        </div>

        {message && (
          <div className="mt-6 p-3 bg-green-100 border border-green-300 text-green-800 rounded text-center">
            {message}
          </div>
        )}

        <div className="mt-10 border-t pt-4">
          <h2 className="text-xl font-semibold mb-2">Reviews</h2>
          <p className="text-gray-500 italic">No reviews yet.</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
