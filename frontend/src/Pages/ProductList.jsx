import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../Components/ProductCard";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();
  const search = searchParams.get("search"); 

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        // let url = "http://localhost:5000/products?";
         let url = `${API_BASE_URL}/products?`;
        const params = [];

        if (search) params.push(`search=${encodeURIComponent(search)}`);
        if (selectedCategory !== "All") params.push(`category=${encodeURIComponent(selectedCategory)}`);

        if (params.length > 0) url += params.join("&");

        const res = await axios.get(url);
        const data = res.data.products || res.data;

        console.log(" PRODUCTS:", data);
        setProducts(data);
      } catch (err) {
        console.error(" Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, selectedCategory]); 


  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/categories`)
      .then((res) => {
        console.log(" CATEGORIES:", res.data);
        const catNames = res.data.map((c) => c.name || c);
        setCategories(["All", ...catNames]);
      })
      .catch((err) => console.error(" Error fetching categories:", err));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin h-8 w-8 border-4 border-blue-400 border-t-transparent rounded-full"></div>
        <p className="ml-3 text-gray-600">Loading products...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center mt-32">
        <h2 className="text-2xl font-semibold mb-2">No Products Found 🛍️</h2>
        {search ? (
          <p className="text-gray-500">
            No results for "<span className="font-semibold">{search}</span>"
          </p>
        ) : (
          <p className="text-gray-500">
            Try choosing a different category or browse all products.
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="m-6">
      <div className="flex items-center justify-between mb-6">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="p-2 border rounded-lg"
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {search && (
          <p className="text-gray-500 text-sm">
            Showing results for "<span className="font-medium">{search}</span>"
          </p>
        )}
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:m-10">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
