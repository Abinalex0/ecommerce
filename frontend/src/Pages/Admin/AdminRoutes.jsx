import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminProtectedRoute({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/admin/check", { withCredentials: true })
      .catch(() => navigate("/admin/login"));
  }, []);

  return children;
}

