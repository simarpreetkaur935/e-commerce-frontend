import { NavLink } from "react-router-dom";

const AdminSidebar = () => {

     const role = localStorage.getItem
  const menus = [
    {
      name: "Dashboard",
      path: `/${role}/dashboard`,
      isShow: true,
    },

    { name: "Products", path: "/admin/products" },
    { name: "Categories", path: "/admin/categories" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Users", path: "/admin/users" },
    { name: "Settings", path: `/${role}}/settings`, isShow: role === "admin" },
  ];

  const adminMenu = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Products", path: "/admin/products" },
    { name: "Categories", path: "/admin/categories" },
    { name: "Orders", path: "/admin/orders" },
    { name: "Users", path: "/admin/users" },
  ];

  const sellerMenu = [
    { name: "Dashboard", path: "/seller/dashboard" },
    { name: "My Products", path: "/seller/products" },
    { name: "Add Product", path: "/seller/products/create" },
    { name: "My Orders", path: "/seller/orders" },
    { name: "Profile", path: "/seller/profile" },
  ];

  const menuItems = role === "admin" ? adminMenu : sellerMenu;

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white p-5">
      <h2 className="text-2xl font-bold mb-8">
        {role === "admin" ? "Admin Panel" : "Seller Panel"}
      </h2>

      <nav className="flex flex-col gap-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `p-2 rounded transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
