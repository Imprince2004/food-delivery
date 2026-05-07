import { Routes, Route, Link, useLocation } from "react-router-dom";
import ManageFoods from "./ManageFoods";
import ViewUsers from "./ViewUsers";
import OrderSummary from "./OrderSummary";
import { useAuth } from "../../context/AuthContext";

export default function AdminDashboard() {
  const { logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "active" : "";

  return (
    <div className="admin-dashboard animate-fade">
      <div className="admin-sidebar glass">
        <h3>Admin Panel</h3>
        <nav>
          <Link to="/admin" className={isActive("/admin")}>📦 Manage Foods</Link>
          <Link to="/admin/users" className={isActive("/admin/users")}>👥 View Users</Link>
          <Link to="/admin/orders" className={isActive("/admin/orders")}>🧾 All Invoices</Link>
        </nav>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>

      <div className="admin-content">
        <Routes>
          <Route path="/" element={<ManageFoods />} />
          <Route path="/users" element={<ViewUsers />} />
          <Route path="/orders" element={<OrderSummary />} />
        </Routes>
      </div>
    </div>
  );
}
