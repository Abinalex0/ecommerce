// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function AdminOrders() {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/admin/orders", {
//           withCredentials: true,
//         });
//         setOrders(res.data.orders);
//       } catch (error) {
//         console.log("Error fetching orders:", error);
//       }
//     };

//     fetchOrders();
//   }, []);
// const handleStatusChange = async (orderId, newStatus) => {
//   try {
//     await axios.put(
//       `http://localhost:5000/admin/orders/${orderId}`,
//       { status: newStatus },
//       { withCredentials: true }
//     );
//     setOrders((prev) =>
//       prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
//     );
//     alert(` Order marked as ${newStatus}`);
//   } catch (err) {
//     console.error("Error updating status:", err);
//     alert(" Failed to update order status");
//   }
// };

// const handleDeleteOrder = async (orderId) => {
//   if (!window.confirm("Are you sure you want to delete this order?")) return;

//   try {
//     await axios.delete(`http://localhost:5000/admin/orders/${orderId}`, {
//       withCredentials: true,
//     });
//     setOrders((prev) => prev.filter((o) => o._id !== orderId));
//     alert("🗑️ Order deleted successfully");
//   } catch (err) {
//     console.error("Error deleting order:", err);
//     alert(" Failed to delete order");
//   }
// };

//   return (
//     <div className="bg-white p-6 rounded shadow">
//       <h1 className="text-2xl font-bold mb-4">Orders</h1>

//       {/* <table className="w-full border-collapse border border-gray-300">
//         <thead>
//           <tr className="bg-gray-200">
//             <th className="border p-2">Order ID</th>
//             <th className="border p-2">Customer</th>
//             <th className="border p-2">Total Amount</th>
//             <th className="border p-2">Status</th>
//             <th className="border p-2">Date</th>
//           </tr>
//         </thead>

//         <tbody>
//           {orders.length > 0 ? (
//             orders.map((order) => (
//               <tr key={order._id}>
//                 <td className="border p-2">{order._id}</td>
//                 <td className="border p-2">{order.name || "Unknown"}</td>
//                 <td className="border p-2">₹{order.totalAmount}</td>
//                 <td className="border p-2">{order.status}</td>
//                 <td className="border p-2">
//                   {new Date(order.createdAt).toLocaleDateString()}
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td className="border p-2 text-center" colSpan="5">
//                 No orders found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table> */}

//       <table className="w-full border-collapse border border-gray-300">
//   <thead>
//     <tr className="bg-gray-200">
//       <th className="border p-2">Order ID</th>
//       <th className="border p-2">Customer</th>
//       <th className="border p-2">Total Amount</th>
//       <th className="border p-2">Status</th>
//       <th className="border p-2">Date</th>
//       <th className="border p-2">Actions</th>
//     </tr>
//   </thead>

//   <tbody>
//     {orders.length > 0 ? (
//       orders.map((order) => (
//         <tr key={order._id}>
//           <td className="border p-2">{order._id}</td>
//           <td className="border p-2">{order.userId?.username || order.name || "Unknown"}</td>
//           <td className="border p-2">₹{order.totalAmount}</td>
//           <td className="border p-2">{order.status}</td>
//           <td className="border p-2">
//             {new Date(order.date).toLocaleDateString()}

//           </td>
//           <td className="border p-2 flex gap-2">
//             <select
//               value={order.status}
//               onChange={(e) =>
//                 handleStatusChange(order._id, e.target.value)
//               }
//               className="border rounded px-2 py-1"
//             >
//               <option value="pending">Pending</option>
//               <option value="shipped">Shipped</option>
//               <option value="delivered">Delivered</option>
//               <option value="cancelled">Cancelled</option>
//             </select>

//             <button
//               onClick={() => handleDeleteOrder(order._id)}
//               className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
//             >
//               Delete
//             </button>
//           </td>
//         </tr>
//       ))
//     ) : (
//       <tr>
//         <td className="border p-2 text-center" colSpan="6">
//           No orders found
//         </td>
//       </tr>
//     )}
//   </tbody>
// </table>

//     </div>
//   );
// }






import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  // 🧱 For Delete Confirmation Modal
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/admin/orders", {
          withCredentials: true,
        });
        setOrders(res.data.orders);
      } catch (error) {
        console.log("Error fetching orders:", error);
        setMessage("❌ Failed to load orders.");
        setIsError(true);
      }
    };

    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/admin/orders/${orderId}`,
        { status: newStatus },
        { withCredentials: true }
      );

      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );

      setMessage(`✅ Order marked as ${newStatus}`);
      setIsError(false);
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error updating status:", err);
      setMessage("❌ Failed to update order status.");
      setIsError(true);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // 🧾 Open modal
  const confirmDelete = (orderId) => {
    setSelectedOrderId(orderId);
    setShowConfirm(true);
  };

  // 🗑️ Delete order
  const handleDeleteOrder = async () => {
    try {
      await axios.delete(`http://localhost:5000/admin/orders/${selectedOrderId}`, {
        withCredentials: true,
      });
      setOrders((prev) => prev.filter((o) => o._id !== selectedOrderId));

      setMessage("🗑️ Order deleted successfully.");
      setIsError(false);
      setShowConfirm(false);
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error deleting order:", err);
      setMessage("❌ Failed to delete order.");
      setIsError(true);
      setShowConfirm(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow min-h-screen relative">
      <h1 className="text-2xl font-bold mb-4">📦 Orders Management</h1>

      {/* ✅ Inline Feedback Message */}
      {message && (
        <div
          className={`mb-4 p-3 rounded text-center ${
            isError
              ? "bg-red-100 text-red-700 border border-red-300"
              : "bg-green-100 text-green-700 border border-green-300"
          }`}
        >
          {message}
        </div>
      )}

      <table className="w-full border-collapse border border-gray-300 rounded-lg">
        <thead>
          <tr className="bg-gray-200 text-gray-700">
            <th className="border p-2">Order ID</th>
            <th className="border p-2">Customer</th>
            <th className="border p-2">Total Amount</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.length > 0 ? (
            orders.map((order) => (
              <tr
                key={order._id}
                className="hover:bg-gray-50 transition text-center"
              >
                <td className="border p-2">{order._id}</td>
                <td className="border p-2">
                  {order.userId?.username || order.name || "Unknown"}
                </td>
                <td className="border p-2 font-medium text-green-700">
                  ₹{order.totalAmount}
                </td>
                <td className="border p-2 capitalize">{order.status}</td>
                <td className="border p-2">
                  {new Date(order.date).toLocaleDateString()}
                </td>
                <td className="border p-2 flex justify-center gap-2">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order._id, e.target.value)
                    }
                    className="border rounded px-2 py-1 text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>

                  <button
                    onClick={() => confirmDelete(order._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                className="border p-3 text-center text-gray-500"
                colSpan="6"
              >
                No orders found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 🧱 Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center border">
            <h2 className="text-lg font-semibold mb-3 text-gray-800">
              Confirm Delete
            </h2>
            <p className="text-black mb-5">
              Are you sure you want to delete this order?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={handleDeleteOrder}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
