

// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function Users() {
//   const [users, setUsers] = useState([]);

//   const fetchUsers = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/admin/users", {
//         withCredentials: true,
//       });
//       setUsers(res.data);
//     } catch (err) {
//       console.error("Error fetching users:", err);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const handleToggle = async (id) => {
//     try {
//       const res = await axios.put(
//         `http://localhost:5000/admin/users/${id}/toggle`,
//         {},
//         { withCredentials: true }
//       );

//       alert(res.data.message);
//       fetchUsers(); 
//     } catch (err) {
//       console.error("Error updating status:", err);
//     }
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Manage Users</h1>

//       <table className="w-full bg-white shadow rounded border">
//         <thead>
//           <tr className="bg-gray-200 text-left">
//             <th className="p-2 border">ID</th>
//             <th className="p-2 border">Name</th>
//             <th className="p-2 border">Email</th>
//             <th className="p-2 border">Status</th>
//             <th className="p-2 border">Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {users.length > 0 ? (
//             users.map((u) => (
//               <tr key={u._id} className="border-b hover:bg-gray-100">
//                 <td className="p-2 border">{u._id}</td>
//                 <td className="p-2 border">{u.username}</td>
//                 <td className="p-2 border">{u.email}</td>
//                 <td
//                   className={`p-2 border font-semibold ${
//                     u.status === "active" ? "text-green-600" : "text-red-600"
//                   }`}
//                 >
//                   {u.status}
//                 </td>
//                 <td className="p-2 border">
//                   <button
//                     onClick={() => handleToggle(u._id)}
//                     className={`px-3 py-1 rounded text-white ${
//                       u.status === "active"
//                         ? "bg-red-600 hover:bg-red-700"
//                         : "bg-green-600 hover:bg-green-700"
//                     }`}
//                   >
//                     {u.status === "active" ? "Deactivate" : "Activate"}
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="5" className="p-4 text-center">
//                 No users found
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import axios from "axios";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  // 🧭 Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/admin/users", {
        withCredentials: true,
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
      setMessage("❌ Failed to fetch users.");
      setIsError(true);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ⚙️ Toggle user active/deactivated
  const handleToggle = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/admin/users/${id}/toggle`,
        {},
        { withCredentials: true }
      );

      setMessage(`✅ ${res.data.message}`);
      setIsError(false);
      fetchUsers();
    } catch (err) {
      console.error("Error updating status:", err);
      setMessage("❌ Failed to update user status.");
      setIsError(true);
    } finally {
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">👥 Manage Users</h1>

      {/* ✅ Inline message */}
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

      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow rounded-lg border border-gray-200 overflow-hidden">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border text-center">Status</th>
              <th className="p-3 border text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u._id} className="border-b hover:bg-gray-50 transition">
                  <td className="p-3 border text-gray-700">{u._id}</td>
                  <td className="p-3 border text-gray-700">{u.username}</td>
                  <td className="p-3 border text-gray-700">{u.email}</td>
                  <td
                    className={`p-3 border font-semibold text-center ${
                      u.status === "active" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {u.status}
                  </td>
                  <td className="p-3 border text-center">
                    <button
                      onClick={() => handleToggle(u._id)}
                      className={`px-4 py-1 rounded-lg font-medium text-white shadow ${
                        u.status === "active"
                          ? "bg-red-600 hover:bg-red-700"
                          : "bg-green-600 hover:bg-green-700"
                      } transition`}
                    >
                      {u.status === "active" ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="p-6 text-center text-gray-500 italic border"
                >
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
