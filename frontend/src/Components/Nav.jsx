import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function Nav() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");

  // useEffect(() => {
  //   axios.get("http://localhost:5000/users/check-auth", { withCredentials: true })
  //     .then(res => {
  //       if (res.data.loggedIn) {
  //         setUser(res.data.session);
  //       }
  //     })
  //     .catch(() => setUser(null));
  // }, []);


useEffect(() => {
  axios
   .get(`${API_BASE_URL}/users/check-auth`, { withCredentials: true })
    .then((res) => {
      if (res.data.loggedIn) {
        setUser(res.data.session);
      }
    })
    .catch((err) => {
      if (err.response?.status === 403) {
        alert("Your account has been deactivated by the admin.");
        navigate("/login");
      }
      setUser(null);
    });
}, []);




  const handleSignClick = () => navigate("/login");

  const handleLogout = async () => {
    await axios.post(`${API_BASE_URL}/users/logout`, {}, { withCredentials: true });
    setUser(null);
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault(); 
    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);

      setSearch("");
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b relative">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <span
          className="text-2xl font-bold text-blue-600 cursor-pointer"
          onClick={() => navigate("/")}
        >
          MegaMart
        </span>

        <form onSubmit={handleSearch} className="flex-1 mx-6">
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-full py-2 px-4 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </form>

        <div className="flex items-center gap-4">
          {!user ? (
            <button
              className="text-gray-700 hover:text-blue-600"
              onClick={handleSignClick}
            >
              Sign In
            </button>
          ) : (
            <>
              <span className="text-gray-600 font-medium">
                Hi, {user.username}
              </span>
              <button
                className="text-red-600 font-medium"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

          <Link
            to="/cart"
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            🛒 Cart
          </Link>
        </div>
      </div>

       <ul className="hidden md:flex justify-center space-x-8 text-gray-700 font-medium">
        <li className="hover:text-blue-600 cursor-pointer" onClick={() => navigate("/")}>Home</li>
        <li className="hover:text-blue-600 cursor-pointer" onClick={()=>navigate("/orders")}>Orders</li>
        <li className="hover:text-blue-600 cursor-pointer" onClick={()=>navigate("/cart")}>Cart</li>
      
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul> 
    </nav>
  );
}

