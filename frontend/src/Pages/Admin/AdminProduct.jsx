// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function AdminProducts() {
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [editData, setEditData] = useState({ id: "", name: "", price: "", stock: "" });
//   const navigate=useNavigate()

//   const fetchProducts = async () => {
//     const res = await axios.get("http://localhost:5000/admin/products", {
//       withCredentials: true,
//     });
//     setProducts(res.data.products || []);
//   };

//   const fetchCategories = async () => {
//     const res = await axios.get("http://localhost:5000/admin/categories", {
//       withCredentials: true,
//     });
//     setCategories(res.data.categories || []);
//   };

//   useEffect(() => {
//     fetchProducts();
//     fetchCategories();
//   }, []);

//   const deleteProduct = async (id) => {
//     if (window.confirm("Are you sure you want to delete this product?")) {
//       await axios.delete(`http://localhost:5000/admin/products/${id}`, {
//         withCredentials: true,
//       });
//       fetchProducts();
//     }
//   };

//   const openEditModal = (product) => {
//     setEditData({
//       id: product._id,
//       name: product.name,
//       price: product.price,
//       stock: product.stock,
//     });
//     setShowEditModal(true);
//   };

//   const handleUpdate = async () => {
//     const { id, name, price, stock } = editData;

//     const updatedFields = {};
//     if (name) updatedFields.name = name;
//     if (price) updatedFields.price = price;
//     if (stock) updatedFields.stock = stock;

//     if (Object.keys(updatedFields).length === 0) {
//       alert("No changes made.");
//       return;
//     }

//     await axios.put(
//       `http://localhost:5000/admin/products/${id}`,
//       updatedFields,
//       { withCredentials: true }
//     );

//     setShowEditModal(false);
//     fetchProducts();
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 p-8">
//       <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-3xl font-bold text-gray-800"> Product Management</h2>
//           <button
//             onClick={()=>navigate("/admin/add-product")}
//             className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
//           >
//              Add New Product
//           </button>
//         </div>

//         {products.length === 0 ? (
//           <p className="text-gray-500 text-center py-8 text-lg">No products found.</p>
//         ) : (
//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {products.map((p) => (
//               <div
//                 key={p._id}
//                 className="border rounded-xl p-5 shadow-sm bg-gray-100 hover:shadow-md transition"
//               >
//                 {p.image && (
//                   <img
//                     src={`http://localhost:5000${p.image}`}
//                     alt={p.name}
//                     className="w-full h-40 rounded-lg mb-3"
//                   />
//                 )}

//                 <h3 className="text-lg font-semibold text-gray-800 truncate">{p.name}</h3>

//                 <p className="text-gray-600 mt-1">
//                   <span className="font-medium text-indigo-700">₹{p.price}</span>
//                   <br />
//                   <span className="text-sm text-gray-500">{p?.category || "Uncategorized"}</span>
//                   <br />
//                   <span className="text-sm text-green-600">Stock: {p?.stock ?? 0}</span>
//                 </p>

//                 <div className="flex justify-between items-center mt-4">
//                   <button
//                     onClick={() => openEditModal(p)}
//                     className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition"
//                   >
//                      Edit
//                   </button>
//                   <button
//                     onClick={() => deleteProduct(p._id)}
//                     className="px-3 py-1 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition"
//                   >
//                      Delete
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {showEditModal && (
//         <div className="fixed inset-0 flex justify-center items-center bg-white bg-opacity-40">
//           <div className="bg-white p-6 rounded-lg shadow-lg w-96">
//             <h2 className="text-xl font-semibold mb-4 text-gray-800">Edit Product</h2>

//             <div className="space-y-3">
//               <input
//                 type="text"
//                 value={editData.name}
//                 onChange={(e) => setEditData({ ...editData, name: e.target.value })}
//                 placeholder="Product name"
//                 className="w-full border rounded px-3 py-2"
//               />
//               <input
//                 type="number"
//                 value={editData.price}
//                 onChange={(e) => setEditData({ ...editData, price: e.target.value })}
//                 placeholder="Price"
//                 className="w-full border rounded px-3 py-2"
//               />
//               <input
//                 type="number"
//                 value={editData.stock}
//                 onChange={(e) => setEditData({ ...editData, stock: e.target.value })}
//                 placeholder="Stock quantity"
//                 className="w-full border rounded px-3 py-2"
//               />
//             </div>

//             <div className="flex justify-end gap-3 mt-5">
//               <button
//                 onClick={() => setShowEditModal(false)}
//                 className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleUpdate}
//                 className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
//               >
//                 Update
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editData, setEditData] = useState({ id: "", name: "", price: "", stock: "" });
  const [productToDelete, setProductToDelete] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
     const res = await axios.get(`${API_BASE_URL}/admin/products`, {
        withCredentials: true,
      });
      setProducts(res.data.products || []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setMessage("❌ Failed to load products.");
      setIsError(true);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/admin/categories`, {
        withCredentials: true,
      });
      setCategories(res.data.categories || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // 🗑️ Open delete confirmation modal
  const confirmDelete = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const deleteProduct = async () => {
    try {
           await axios.delete(`${API_BASE_URL}/admin/products/${productToDelete._id}`, {

        withCredentials: true,
      });
      setMessage("✅ Product deleted successfully.");
      setIsError(false);
      setShowDeleteModal(false);
      fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
      setMessage("❌ Failed to delete product.");
      setIsError(true);
    } finally {
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const openEditModal = (product) => {
    setEditData({
      id: product._id,
      name: product.name,
      price: product.price,
      stock: product.stock,
    });
    setShowEditModal(true);
  };

  const handleUpdate = async () => {
    const { id, name, price, stock } = editData;

    const updatedFields = {};
    if (name) updatedFields.name = name;
    if (price) updatedFields.price = price;
    if (stock) updatedFields.stock = stock;

    if (Object.keys(updatedFields).length === 0) {
      setMessage("⚠️ No changes made.");
      setIsError(true);
      setTimeout(() => setMessage(""), 2000);
      return;
    }

    try {
      await axios.put(`${API_BASE_URL}/admin/products/${id}`, updatedFields, {
        withCredentials: true,
      });
      setShowEditModal(false);
      setMessage("✅ Product updated successfully.");
      setIsError(false);
      fetchProducts();
    } catch (err) {
      console.error("Error updating product:", err);
      setMessage("❌ Failed to update product.");
      setIsError(true);
    } finally {
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">🛍️ Product Management</h2>
          <button
            onClick={() => navigate("/admin/add-product")}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            ➕ Add New Product
          </button>
        </div>

        {/* ✅ Inline feedback message */}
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

        {products.length === 0 ? (
          <p className="text-gray-500 text-center py-8 text-lg">No products found.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div
                key={p._id}
                className="border rounded-xl p-5 shadow-sm bg-gray-100 hover:shadow-md transition"
              >
                {p.image && (
                  <img
                    src={`http://localhost:5000${p.image}`}
                    alt={p.name}
                    className="w-full h-40 rounded-lg mb-3 object-cover"
                  />
                )}

                <h3 className="text-lg font-semibold text-gray-800 truncate">{p.name}</h3>

                <p className="text-gray-600 mt-1">
                  <span className="font-medium text-indigo-700">₹{p.price}</span>
                  <br />
                  <span className="text-sm text-gray-500">{p?.category || "Uncategorized"}</span>
                  <br />
                  <span className="text-sm text-green-600">Stock: {p?.stock ?? 0}</span>
                </p>

                <div className="flex justify-between items-center mt-4">
                  <button
                    onClick={() => openEditModal(p)}
                    className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => confirmDelete(p)}
                    className="px-3 py-1 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 📝 Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-white bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Edit Product</h2>

            <div className="space-y-3">
              <input
                type="text"
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                placeholder="Product name"
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="number"
                value={editData.price}
                onChange={(e) => setEditData({ ...editData, price: e.target.value })}
                placeholder="Price"
                className="w-full border rounded px-3 py-2"
              />
              <input
                type="number"
                value={editData.stock}
                onChange={(e) => setEditData({ ...editData, stock: e.target.value })}
                placeholder="Stock quantity"
                className="w-full border rounded px-3 py-2"
              />
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🗑️ Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center border">
            <h3 className="text-lg font-semibold mb-3 text-black">
              Are you sure you want to delete this product?
            </h3>
            <p className="text-black mb-5">{productToDelete?.name}</p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={deleteProduct}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
