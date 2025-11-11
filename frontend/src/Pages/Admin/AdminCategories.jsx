

import React, { useEffect, useState } from "react";
import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteName, setDeleteName] = useState("");

  const fetchCategories = () => {
    axios
       .get(`${API_BASE_URL}/admin/categories`, { withCredentials: true })
      .then((res) => setCategories(res.data.categories || []))
      .catch(() => {
        setMessage(" Failed to fetch categories");
        setIsError(true);
      });
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setMessage("⚠️ Category name required");
      setIsError(true);
      setTimeout(() => setMessage(""), 2500);
      return;
    }

    try {
      if (editId) {
        await axios.put(
          `${API_BASE_URL}/admin/categories/${editId}`,
          { name },
          { withCredentials: true }
        );
        setMessage(" Category updated successfully!");
      } else {
        await axios.post(
           `${API_BASE_URL}/admin/categories`,
          { name },
          { withCredentials: true }
        );
        setMessage(" Category added successfully!");
      }

      setIsError(false);
      setName("");
      setEditId(null);
      fetchCategories();
    } catch (err) {
      setMessage(" Operation failed");
      setIsError(true);
    } finally {
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`${API_BASE_URL}/admin/categories/${deleteId}`, {
        withCredentials: true,
      });
      setMessage(` "${deleteName}" deleted successfully`);
      setIsError(false);
      setShowDeleteModal(false);
      fetchCategories();
    } catch (err) {
      setMessage(" Failed to delete category");
      setIsError(true);
    } finally {
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const confirmDelete = (id, name) => {
    setDeleteId(id);
    setDeleteName(name);
    setShowDeleteModal(true);
  };

  const handleEdit = (id, oldName) => {
    setEditId(id);
    setName(oldName);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">📂 Category Management</h1>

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

      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap gap-2 mb-6 bg-white p-4 rounded-lg shadow"
      >
        <input
          type="text"
          placeholder="Category name"
          className="border p-2 rounded w-64 focus:outline-none focus:ring focus:ring-blue-200"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700 transition"
        >
          {editId ? "Update" : "Add"}
        </button>

        {editId && (
          <button
            onClick={() => {
              setEditId(null);
              setName("");
            }}
            className="bg-gray-500 text-white px-4 rounded hover:bg-gray-600 transition"
            type="button"
          >
            Cancel
          </button>
        )}
      </form>

      <table className="w-full border-collapse bg-white shadow rounded-lg overflow-hidden">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left">Category Name</th>
            <th className="border p-2 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {categories.length > 0 ? (
            categories.map((cat) => (
              <tr key={cat._id} className="hover:bg-gray-50 transition">
                <td className="border p-2">{cat.name}</td>
                <td className="border p-2 flex gap-2 justify-center">
                  <button
                    onClick={() => handleEdit(cat._id, cat.name)}
                    className="bg-yellow-500 px-3 py-1 text-white rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => confirmDelete(cat._id, cat.name)}
                    className="bg-red-600 px-3 py-1 text-white rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="2"
                className="p-4 text-center text-gray-500 italic border"
              >
                No categories found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-80 text-center shadow-lg border">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Delete Category?
            </h3>
            <p className="text-gray-500 mb-5">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-red-600">{deleteName}</span>?
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-600 px-4 py-2 text-white rounded hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
