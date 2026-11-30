import { Link, useLoaderData } from "react-router-dom";

interface DashboardData {
  paidOrders: number;
  returnedOrders: number;
  cancelledOrders: number;
}

const Dashboard = () => {
  // Get user and role from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user.roles;

  // Get dashboard statistics from loader
  const { paidOrders, returnedOrders, cancelledOrders } =
    useLoaderData() as DashboardData;

 
return (
  <div className="space-y-8">

    {/* Dashboard Heading */}
    <div>
      <h1 className="text-3xl font-bold text-gray-800">
        Dashboard
      </h1>

      <p className="text-gray-500 mt-2">
        Welcome to your dashboard.
      </p>
    </div>

   {/* Order Statistics - Admin and Seller */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

  {/* Paid Orders */}
  <div className="bg-white p-6 rounded-lg shadow">
    <h2 className="text-gray-500">Paid Orders</h2>
    <p className="text-3xl font-bold text-green-600 mt-3">
      {paidOrders ?? 0}
    </p>
  </div>

  {/* Returned Orders */}
  <div className="bg-white p-6 rounded-lg shadow">
    <h2 className="text-gray-500">Returned Orders</h2>
    <p className="text-3xl font-bold text-orange-500 mt-3">
      {returnedOrders ?? 0}
    </p>
  </div>

  {/* Cancelled Orders */}
  <div className="bg-white p-6 rounded-lg shadow">
    <h2 className="text-gray-500">Cancelled Orders</h2>
    <p className="text-3xl font-bold text-red-500 mt-3">
      {cancelledOrders ?? 0}
    </p>
  </div>

</div>


    {/* Dashboard Actions */}
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-5">
        Manage Your Store
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* All Products - Admin Only */}
        {role === "admin" && (
          <Link
            to={`/${role}/products`}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              All Products
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              View and manage all products.
            </p>
            <p className="text-blue-600 font-medium mt-5">
              Go to page →
            </p>
          </Link>
        )}

        {/* My Products - Admin and Seller */}
        <Link
          to={`/${role}/products`}
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
        >
          <h3 className="text-lg font-semibold text-gray-800">
            My Products
          </h3>
          <p className="text-sm text-gray-500 mt-2">
            View and manage your products.
          </p>
          <p className="text-blue-600 font-medium mt-5">
            Go to page →
          </p>
        </Link>

        {/* Categories - Admin Only */}
        {role === "admin" && (
          <Link
            to={`/${role}/categories`}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              Manage Categories
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Add, update and delete categories.
            </p>
            <p className="text-blue-600 font-medium mt-5">
              Go to page →
            </p>
          </Link>
        )}

        {/* All Orders - Admin Only */}
        {role === "admin" && (
          <Link
            to={`/${role}/orders`}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              All Orders
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              View and manage all customer orders.
            </p>
            <p className="text-blue-600 font-medium mt-5">
              Go to page →
            </p>
          </Link>
        )}

        {/* My Orders - Admin and Seller */}
        <Link
          to={`/${role}/orders`}
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
        >
          <h3 className="text-lg font-semibold text-gray-800">
            My Orders
          </h3>
          <p className="text-sm text-gray-500 mt-2">
            View orders containing your products.
          </p>
          <p className="text-blue-600 font-medium mt-5">
            Go to page →
          </p>
        </Link>

        {/* Users - Admin Only */}
        {role === "admin" && (
          <Link
            to={`/${role}/users`}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              Manage Users
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              View and manage registered users.
            </p>
            <p className="text-blue-600 font-medium mt-5">
              Go to page →
            </p>
          </Link>
        )}

        {/* Add Product - Seller */}
        {role === "seller" && (
          <Link
            to={`/${role}/products/create`}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              Add Product
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Add a new product to your store.
            </p>
            <p className="text-blue-600 font-medium mt-5">
              Go to page →
            </p>
          </Link>
        )}

        {/* Seller Profile */}
        {role === "seller" && (
          <Link
            to={`/${role}/profile`}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              My Profile
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              View and update your seller profile.
            </p>
            <p className="text-blue-600 font-medium mt-5">
              Go to page →
            </p>
          </Link>
        )}

      </div>
    </div>
  </div>
);

};

export default Dashboard;
