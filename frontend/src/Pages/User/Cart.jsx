
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(sessionStorage.getItem("user"));
  const userId = user?.userId;

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/cart`,  { withCredentials: true });
        setCart(res.data);
      } catch (err) {
        console.error(" Error fetching cart:", err);
        setMessage(" Failed to load cart. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  const updateQuantity = async (productId, action) => {
    try {
      const item = cart.items.find((i) => i.productId === productId);

      if (action === "increase" && item.quantity >= item.stock) {
        setMessage(` Only ${item.stock} left in stock`);
        setTimeout(() => setMessage(""), 2000);
        return;
      }

      const endpoint =
        action === "increase"
         ? `${API_BASE_URL}/cart/add`
          : `${API_BASE_URL}/cart/remove`;

      const updatedItems = cart.items.map((i) =>
        i.productId === productId
          ? {
              ...i,
              quantity:
                action === "increase"
                  ? i.quantity + 1
                  : Math.max(1, i.quantity - 1),
            }
          : i
      );
      setCart({ ...cart, items: updatedItems });

      await axios.post(endpoint, { userId, productId }, { withCredentials: true });

      const res = await axios.get(`${API_BASE_URL}/cart`,  { withCredentials: true });
      setCart(res.data);
    } catch (err) {
      console.error("Error updating cart:", err);
      setMessage(" Could not update cart.");
    }
  };

  const handlePlaceOrder = async () => {
    try {
      setMessage("⌛ Placing your order...");
     await axios.post(`${API_BASE_URL}/orders/place`, {}, { withCredentials: true });

      setMessage(" Order placed successfully!");
      setTimeout(() => navigate("/orders"), 1000);
    } catch (err) {
      console.error("Order Error:", err);
      setMessage(
        err.response?.data?.message || " Something went wrong while placing the order."
      );
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin h-8 w-8 border-4 border-blue-400 border-t-transparent rounded-full"></div>
        <p className="ml-3 text-gray-600">Loading your cart...</p>
      </div>
    );
  }

  if (!cart || !cart.items.length) {
    return (
      <div className="text-center mt-32">
        <h2 className="text-2xl font-semibold mb-2">Your Cart is Empty 🛒</h2>
        <p className="text-gray-500">Add items to your cart to continue shopping!</p>
        <a
          href="/products"
          className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Browse Products
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-20 p-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Cart</h1>

      {message && (
        <div className="mb-4 text-center p-3 bg-green-100 text-green-700 rounded">
          {message}
        </div>
      )}

      {cart.items.map((item) => (
        <div
          key={item.productId}
          className="flex items-center gap-6 border-b py-4 hover:bg-gray-50 transition"
        >
          <img
            src={`http://localhost:5000${item.image}`}
            alt={item.name}
            className="w-24 h-24 object-cover rounded-md"
          />

          <div className="flex-1">
            <h2 className="font-semibold text-gray-800">{item.name}</h2>
            <p className="text-gray-600">₹{item.price}</p>

            <div className="flex items-center gap-3 mt-2">
              <button
                className="px-3 py-1 border rounded hover:bg-gray-200"
                onClick={() => updateQuantity(item.productId, "decrease")}
              >
                −
              </button>

              <span className="font-bold">{item.quantity}</span>

              <button
                className="px-3 py-1 border rounded hover:bg-gray-200"
                onClick={() => updateQuantity(item.productId, "increase")}
              >
                +
              </button>
            </div>
          </div>

          <p className="font-bold text-lg text-gray-700">
            ₹{item.price * item.quantity}
          </p>
        </div>
      ))}

      <div className="flex justify-between items-center mt-6">
        <h2 className="text-xl font-semibold">
          Total: <span className="text-green-700">₹{cart.totalAmount}</span>
        </h2>

        <button
          onClick={handlePlaceOrder}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          💳 Place Order
        </button>
      </div>
    </div>
  );
}

export default Cart;
