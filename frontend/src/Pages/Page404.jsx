import { useNavigate } from "react-router-dom";
// import { ArrowLeft } from "lucide-react"; // optional icon library

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-6">
      <h1 className="text-9xl font-extrabold text-gray-300">404</h1>

      <h2 className="text-3xl font-bold text-gray-800 mt-4">
        Oops! Page not found
      </h2>

      <p className="text-gray-600 mt-3 max-w-md">
        The page you’re looking for doesn’t exist or has been moved.
      </p>

      <button
        onClick={() => navigate("/")}
        className="mt-8 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-all shadow-md"
      >
        {/* <ArrowLeft className="w-5 h-5" /> */}
        Go Back Home
      </button>

      <div className="mt-12 text-sm text-gray-400">
        © {new Date().getFullYear()} MegaMart. All rights reserved.
      </div>
    </div>
  );
}
