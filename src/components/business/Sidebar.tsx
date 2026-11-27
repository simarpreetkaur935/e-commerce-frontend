import { NavLink } from "react-router-dom";

const AdminSidebar = () => {
  const role = JSON.parse(localStorage.getItem("user") as string);

  const menus = [
    {
      name: "Dashboard",
      path: "dashboard",
      isShow: true,
    },
    {
      name: "Products",
      path: "products",
      isShow: true,
    },
    {
      name: "My Products",
      path: "products",
      isShow: true,
    },
    {
      name: "Add Product",
      path: "products/create",
      isShow: true,
    },
    {
      name: "Categories",
      path: "categories",
      isShow: true,
    },
    {
      name: "Orders",
      path: "orders",
      isShow: true,
    },
    {
      name: "My Orders",
      path: "orders",
      isShow: true,
    },
    {
      name: "Users",
      path: "users",
      isShow: true,
    },
    {
      name: "Settings",
      path: "settings",
      isShow: role === "admin",
    },
    {
      name: "Profile",
      path: "profile",
      isShow: true,
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white p-5">
      <nav className="flex flex-col gap-4">
        {menus.map(
          (item) =>
            item.isShow && (
              <NavLink
                key={`${item.name}-${item.path}`}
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
            ),
        )}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
