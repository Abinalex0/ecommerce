
import React, { useEffect, useState } from "react";
import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/orders`, {
          withCredentials: true,
        });
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setMessage(" Failed to load orders. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleCancel = async () => {
    if (!selectedOrder) return;

    try {
      await axios.put(
        `${API_BASE_URL}/orders/cancel/${selectedOrder}`,
        {},
        { withCredentials: true }
      );

      setOrders((prev) =>
        prev.map((o) =>
          o._id === selectedOrder ? { ...o, status: "Cancelled" } : o
        )
      );

      setMessage("Order cancelled successfully!");
      setTimeout(() => setMessage(""), 2000);
    } catch (err) {
      console.error("Error cancelling order:", err);
      setMessage(" Failed to cancel order. Please try again.");
      setTimeout(() => setMessage(""), 2000);
    } finally {
      setShowConfirm(false);
      setSelectedOrder(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin h-8 w-8 border-4 border-blue-400 border-t-transparent rounded-full"></div>
        <p className="ml-3 text-gray-600">Loading your orders...</p>
      </div>
    );
  }

  if (!orders.length) {
    return (
      <div className="text-center mt-32">
        <h2 className="text-2xl font-semibold mb-2">No Orders Yet 🛍️</h2>
        <p className="text-gray-500">
          Browse our products and place your first order!
        </p>
        <a
          href="/products"
          className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          🛒 Start Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-20 p-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">My Orders</h1>

      {message && (
        <div className="mb-4 text-center p-3 bg-green-100 text-green-700 rounded">
          {message}
        </div>
      )}

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition bg-white"
          >
            <div className="flex justify-between items-center mb-3">
              <div>
                <p className="font-semibold text-gray-800">
                  Order ID: {order._id}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(order.date).toLocaleString()}
                </p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  order.status === "Delivered"
                    ? "bg-green-100 text-green-700"
                    : order.status === "Cancelled"
                    ? "bg-red-100 text-red-700"
                    : order.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {order.status}
              </span>
            </div>

            <div className="border-t border-b py-3">
              {order.items.map((item) => (
                <div
                  key={item.productId}
                  className="flex justify-between py-1 text-gray-700"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-4">
              <span className="font-semibold text-lg">
                Total: ₹{order.totalAmount}
              </span>

              {order.status !== "Cancelled" && (
                <button
                  onClick={() => {
                    setSelectedOrder(order._id);
                    setShowConfirm(true);
                  }}
                  className="bg-red-600 text-white px-4 py-1.5 rounded-lg hover:bg-red-700 transition"
                >
                  Cancel Order
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {showConfirm && (
        <div className="fixed inset-0 bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-80 p-6 text-center border ">
            <h2 className="text-lg font-semibold text-black mb-4">
              Cancel this order?
            </h2>
            <p className="text-black mb-6">
              Are you sure you want to cancel this order? This action cannot be
              undone.
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={handleCancel}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Yes, Cancel
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400 transition"
              >
                No, Keep
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
