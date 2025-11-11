import { Outlet, Link } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex">
      {/* <aside className="w-64 bg-gray-900 text-white min-h-screen p-4">
        <h2 className="text-xl font-bold">Admin Panel</h2>

        <ul className="mt-4 space-y-3">
          <li><Link to="/admin/dashboard">Dashboard</Link></li>
          <li><Link to="/admin/add-product">Add Products</Link></li>
          <li><Link to="/admin/users">Users</Link></li>
          <li><Link to="/admin/orders">Orders</Link></li>
        </ul>
      </aside> */}

      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
