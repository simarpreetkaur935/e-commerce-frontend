import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Settings,
  UserCircle,
  LogOut,
  Tags,
} from "lucide-react";
import api from "../../api/axios";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error: unknown) {
      console.error("Logout Error:", error);
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
    }
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    }`;

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white p-5 flex flex-col">
      <h2 className="text-xl font-bold mb-8">Admin Panel</h2>

      <nav className="flex flex-col gap-2 flex-1">
        <NavLink to="dashboard" className={linkClass}>
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="products" className={linkClass}>
          <Package size={20} />
          Products
        </NavLink>

        <NavLink to="categories" className={linkClass}>
          <Tags size={20} />
          Categories
        </NavLink>

        <NavLink to="orders" className={linkClass}>
          <ShoppingBag size={20} />
          Orders
        </NavLink>

        <NavLink to="users" className={linkClass}>
          <Users size={20} />
          Users
        </NavLink>

        <NavLink to="settings" className={linkClass}>
          <Settings size={20} />
          Settings
        </NavLink>

        <NavLink to="profile" className={linkClass}>
          <UserCircle size={20} />
          Profile
        </NavLink>
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-gray-700 transition"
      >
        <LogOut size={20} />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
