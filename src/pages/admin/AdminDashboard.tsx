
import { Link, useLoaderData } from "react-router-dom";

interface DashboardData {
  success: boolean;
  message: string;
  paidOrders: number;
  returnedOrders: number;
  cancelledOrders: number;
}

interface AdminDashboardProps {
  role: "admin" | "seller";
}

const AdminDashboard = ({ role }: AdminDashboardProps) => {
  const data = useLoaderData() as DashboardData;

  const isAdmin = role === "admin";

  const sellerActions = [
    {
      title: "Add Product",
      description: "Add a new product to your store.",
      path: "/seller/products/create",
    },
    {
      title: "My Products",
      description: "View and manage your products.",
      path: "/seller/products",
    },
    {
      title: "My Orders",
      description: "View orders containing your products.",
      path: "/seller/orders",
    },
    {
      title: "My Profile",
      description: "View and update your seller profile.",
      path: "/seller/profile",
    },
  ];

  const adminActions = [
    {
      title: "Manage Products",
      description: "View and manage all products.",
      path: "/admin/products",
    },
    {
      title: "Manage Categories",
      description: "Add, update and delete categories.",
      path: "/admin/categories",
    },
    {
      title: "Manage Orders",
      description: "View and manage all customer orders.",
      path: "/admin/orders",
    },
    {
      title: "Manage Users",
      description: "View and manage registered users.",
      path: "/admin/users",
    },
  ];

  const actions = isAdmin ? adminActions : sellerActions;

  return (
    <div className="space-y-8">

      {/* Dashboard Heading */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          {isAdmin ? "Admin Dashboard" : "Seller Dashboard"}
        </h1>

        <p className="text-gray-500 mt-2">
          {isAdmin
            ? "Manage your entire e-commerce platform."
            : "Manage your store and products from here."}
        </p>
      </div>

      {/* Admin Statistics */}
      {isAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-gray-500">Paid Orders</h2>
            <p className="text-3xl font-bold text-green-600 mt-3">
              {data.paidOrders}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-gray-500">Returned Orders</h2>
            <p className="text-3xl font-bold text-orange-500 mt-3">
              {data.returnedOrders}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-gray-500">Cancelled Orders</h2>
            <p className="text-3xl font-bold text-red-500 mt-3">
              {data.cancelledOrders}
            </p>
          </div>

        </div>
      )}

      {/* Dashboard Actions */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-5">
          {isAdmin ? "Administration" : "Manage Your Store"}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {actions.map((action) => (
            <Link
              key={action.path}
              to={action.path}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <h3 className="text-lg font-semibold text-gray-800">
                {action.title}
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                {action.description}
              </p>

              <p className="text-blue-600 font-medium mt-5">
                Go to page →
              </p>
            </Link>
          ))}

        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
