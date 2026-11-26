
import { Outlet } from "react-router-dom";
import AdminSidebar from "./Sidebar";

interface AdminLayoutProps {
  role: "admin" | "seller";
}

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar role={role} />

      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
