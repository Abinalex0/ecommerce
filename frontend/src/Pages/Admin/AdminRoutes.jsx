import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function AdminProtectedRoute({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`${API_BASE_URL}/admin/check`, { withCredentials: true })
      .catch(() => navigate("/admin/login"));
  }, []);

  return children;
}

