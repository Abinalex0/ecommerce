// import { Link } from "react-router-dom";
// export default function AdminDashboard() {
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
//       <p className="text-gray-600 mb-6">Welcome to the Admin Panel.</p>

//       <div className="space-y-3">
//         <Link
//           to="/admin/add-product"
//           className="block p-3 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           Add Product
//         </Link>

//         <Link
//           to="/admin/products"
//           className="block p-3 bg-gray-700 text-white rounded hover:bg-gray-800"
//         >
//            Manage Products
//         </Link>


//          <Link
//           to="/admin/categories"
//           className="block p-3 bg-gray-700 text-white rounded hover:bg-gray-800"
//         >
//            Categories
//         </Link>

//         <Link
//           to="/admin/users"
//           className="block p-3 bg-gray-700 text-white rounded hover:bg-gray-800"
//         >
//            View Users
//         </Link>

//         <Link
//           to="/admin/orders"
//           className="block p-3 bg-gray-700 text-white rounded hover:bg-gray-800"
//         >
//            View Orders
//         </Link>
//       </div>
//     </div>
//   );
// }





// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useState } from "react";


// export default function AdminDashboard() {
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);

//   const handleLogout = async () => {
//     try {
//       setLoading(true);
//       await axios.post("http://localhost:5000/admin/logout", {}, { withCredentials: true });
//       alert("Logged out successfully!");
//       navigate("/admin/login");
//     } catch (err) {
//       console.error("Logout error:", err);
//       alert("Failed to logout.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       <div className="flex justify-between items-center mb-8">
//         <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
//            Admin Dashboard
//         </h1>
//         <button
//           onClick={handleLogout}
//           disabled={loading}
//           className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition"
//         >
        
//           {loading ? "Logging out..." : "Logout"}
//         </button>
//       </div>

//       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         <Link
//           to="/admin/add-product"
//           className="flex items-center gap-4 p-6 bg-blue-600 text-white rounded-xl shadow hover:shadow-lg hover:bg-blue-700 transition"
//         >
         
//           <div>
//             <h2 className="text-lg font-semibold">Add Product</h2>
//             <p className="text-sm text-blue-100">Create new products easily.</p>
//           </div>
//         </Link>

//         <Link
//           to="/admin/products"
//           className="flex items-center gap-4 p-6 bg-gray-800 text-white rounded-xl shadow hover:shadow-lg hover:bg-gray-900 transition"
//         >
         
//           <div>
//             <h2 className="text-lg font-semibold">Manage Products</h2>
//             <p className="text-sm text-gray-300">Edit or delete product listings.</p>
//           </div>
//         </Link>

//         <Link
//           to="/admin/categories"
//           className="flex items-center gap-4 p-6 bg-indigo-700 text-white rounded-xl shadow hover:shadow-lg hover:bg-indigo-800 transition"
//         >
        
//           <div>
//             <h2 className="text-lg font-semibold">Categories</h2>
//             <p className="text-sm text-indigo-100">Organize product categories.</p>
//           </div>
//         </Link>

//         <Link
//           to="/admin/users"
//           className="flex items-center gap-4 p-6 bg-teal-600 text-white rounded-xl shadow hover:shadow-lg hover:bg-teal-700 transition"
//         >
//           <div>
//             <h2 className="text-lg font-semibold">View Users</h2>
//             <p className="text-sm text-teal-100">Manage registered users.</p>
//           </div>
//         </Link>

//         <Link
//           to="/admin/orders"
//           className="flex items-center gap-4 p-6 bg-green-600 text-white rounded-xl shadow hover:shadow-lg hover:bg-green-700 transition"
//         >
        
//           <div>
//             <h2 className="text-lg font-semibold">View Orders</h2>
//             <p className="text-sm text-green-100">Track and manage orders.</p>
//           </div>
//         </Link>
//       </div>
//     </div>
//   );
// }




import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);
      await axios.post("http://localhost:5000/admin/logout", {}, { withCredentials: true });
      setMessage("✅ Logged out successfully!");
      setIsError(false);

      setTimeout(() => {
        navigate("/admin/login");
      }, 1500);
    } catch (err) {
      console.error("Logout error:", err);
      setMessage("❌ Failed to logout. Please try again.");
      setIsError(true);
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          ⚙️ Admin Dashboard
        </h1>

        <button
          onClick={handleLogout}
          disabled={loading}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          {loading ? "Logging out..." : "Logout"}
        </button>
      </div>

      {/* ✅ Feedback Message */}
      {message && (
        <div
          className={`mb-6 p-3 rounded text-center font-medium ${
            isError
              ? "bg-red-100 text-red-700 border border-red-300"
              : "bg-green-100 text-green-700 border border-green-300"
          }`}
        >
          {message}
        </div>
      )}

      {/* Dashboard Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          to="/admin/add-product"
          className="flex items-center gap-4 p-6 bg-blue-600 text-white rounded-xl shadow hover:shadow-lg hover:bg-blue-700 transition"
        >
          <div>
            <h2 className="text-lg font-semibold">Add Product</h2>
            <p className="text-sm text-blue-100">Create new products easily.</p>
          </div>
        </Link>

        <Link
          to="/admin/products"
          className="flex items-center gap-4 p-6 bg-gray-800 text-white rounded-xl shadow hover:shadow-lg hover:bg-gray-900 transition"
        >
          <div>
            <h2 className="text-lg font-semibold">Manage Products</h2>
            <p className="text-sm text-gray-300">Edit or delete product listings.</p>
          </div>
        </Link>

        <Link
          to="/admin/categories"
          className="flex items-center gap-4 p-6 bg-indigo-700 text-white rounded-xl shadow hover:shadow-lg hover:bg-indigo-800 transition"
        >
          <div>
            <h2 className="text-lg font-semibold">Categories</h2>
            <p className="text-sm text-indigo-100">Organize product categories.</p>
          </div>
        </Link>

        <Link
          to="/admin/users"
          className="flex items-center gap-4 p-6 bg-teal-600 text-white rounded-xl shadow hover:shadow-lg hover:bg-teal-700 transition"
        >
          <div>
            <h2 className="text-lg font-semibold">View Users</h2>
            <p className="text-sm text-teal-100">Manage registered users.</p>
          </div>
        </Link>

        <Link
          to="/admin/orders"
          className="flex items-center gap-4 p-6 bg-green-600 text-white rounded-xl shadow hover:shadow-lg hover:bg-green-700 transition"
        >
          <div>
            <h2 className="text-lg font-semibold">View Orders</h2>
            <p className="text-sm text-green-100">Track and manage orders.</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
