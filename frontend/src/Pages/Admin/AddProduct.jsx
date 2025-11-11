// import axios from "axios";
// import { useState, useEffect } from "react";

// function AddProduct() {
//   const [formData, setFormData] = useState({
//     id: "",
//     name: "",
//     price: "",
//     description: "",
//     stock: "",
//     category: ""
//   });

//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState("");
//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:5000/categories")
//       .then(res => setCategories(res.data))
//       .catch(err => console.log("Error fetching categories:", err));
//   }, []);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     setImage(file);
//     setPreview(URL.createObjectURL(file));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const data = new FormData();
//     Object.keys(formData).forEach((key) => data.append(key, formData[key]));
//     data.append("image", image);

//     try {
//       await axios.post("http://localhost:5000/admin/products", data, {
//         withCredentials: true,
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       alert(" Product added!");
//       setFormData({  name: "", price: "", description: "", stock: "", category: "" });
//       setImage(null);
//       setPreview("");
//     } catch (err) {
//       console.error(" Error adding product:", err);
//       alert(" Failed to add product");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="mt-20 p-4 flex flex-col gap-3 max-w-sm mx-auto border rounded">
//       <h2 className="text-xl font-semibold mb-2">Add Product</h2>

//       {/* <input name="id" placeholder="Product ID" onChange={handleChange} value={formData.id} required className="border p-2 rounded" /> */}
//       <input name="name" placeholder="Name" onChange={handleChange} value={formData.name} required className="border p-2 rounded" />
//       <input name="price" placeholder="Price" onChange={handleChange} value={formData.price} required type="number" className="border p-2 rounded" />
//       <input name="description" placeholder="Description" onChange={handleChange} value={formData.description} className="border p-2 rounded" />
//       <input name="stock" placeholder="Stock" onChange={handleChange} value={formData.stock} required type="number" className="border p-2 rounded" />

//       <select name="category" value={formData.category} onChange={handleChange} required className="border p-2 rounded">
//         <option value="">Select Category</option>
//         {categories.length > 0 ? (
//           categories.map((cat, i) => (
//             <option key={i} value={cat}>{cat}</option>
//           ))
//         ) : (
//           <option disabled>No Categories Found</option>
//         )}
//       </select>

//       <input type="file" onChange={handleFileChange} required className="border p-2 rounded" />

//       {preview && (
//         <img src={preview} alt="Preview" className="w-32 h-32 object-cover border rounded" />
//       )}

//       <button type="submit" className="bg-blue-600 text-white p-2 rounded">
//         Add Product
//       </button>
//     </form>
//   );
// }

// export default AddProduct;







import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    stock: "",
    category: ""
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [categories, setCategories] = useState([]);

  // ✅ For alert box
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.log("Error fetching categories:", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);
    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    data.append("image", image);

    try {
      await axios.post("http://localhost:5000/admin/products", data, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("✅ Product added successfully!");
      setIsError(false);

      // Reset form after success
      setFormData({ name: "", price: "", description: "", stock: "", category: "" });
      setImage(null);
      setPreview("");

      // Optional redirect after 1.5 seconds
      setTimeout(() => navigate("/admin/products"), 1500);
    } catch (err) {
      console.error("Error adding product:", err);
      setMessage("❌ Failed to add product. Please try again.");
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-20 p-6 max-w-md mx-auto bg-white shadow-md rounded-2xl">
      <h2 className="text-2xl font-semibold mb-4 text-center text-gray-800">Add New Product</h2>

      {/* ✅ Alert Message Box */}
      {message && (
        <div
          className={`mb-4 p-3 text-center rounded-lg border ${
            isError
              ? "bg-red-100 border-red-300 text-red-700"
              : "bg-green-100 border-green-300 text-green-700"
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          value={formData.name}
          required
          className="border p-2 rounded focus:ring-2 focus:ring-blue-200 outline-none"
        />

        <input
          name="price"
          placeholder="Price"
          onChange={handleChange}
          value={formData.price}
          required
          type="number"
          className="border p-2 rounded focus:ring-2 focus:ring-blue-200 outline-none"
        />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          value={formData.description}
          className="border p-2 rounded focus:ring-2 focus:ring-blue-200 outline-none"
        />

        <input
          name="stock"
          placeholder="Stock"
          onChange={handleChange}
          value={formData.stock}
          required
          type="number"
          className="border p-2 rounded focus:ring-2 focus:ring-blue-200 outline-none"
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
          className="border p-2 rounded focus:ring-2 focus:ring-blue-200 outline-none"
        >
          <option value="">Select Category</option>
          {categories.length > 0 ? (
            categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))
          ) : (
            <option disabled>No Categories Found</option>
          )}
        </select>

        <input
          type="file"
          onChange={handleFileChange}
          required
          className="border p-2 rounded"
        />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            className="w-32 h-32 object-cover border rounded mx-auto"
          />
        )}

        <button
          type="submit"
          disabled={loading}
          className={`bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
