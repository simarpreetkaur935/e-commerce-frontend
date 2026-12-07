import { useLoaderData } from "react-router-dom";

interface DashboardData {
  role: string;
  totalSales?: number;
  paidOrders: number;
  cancelledOrders: number;
  returnedOrders: number;
}

const Dashboard = () => {
  const {
    role,
    totalSales = 0,
    paidOrders,
    cancelledOrders,
    returnedOrders,
  } = useLoaderData() as DashboardData;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold capitalize text-gray-800">
          {role} Dashboard
        </h1>

        <p className="mt-2 text-gray-500">{role} order overview.</p>
      </div>

      <section
        aria-label="Order statistics"
        className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
          role === "seller" ? "xl:grid-cols-4" : "xl:grid-cols-3"
        }`}
      >
        {role === "seller" && (
          <div className="rounded-lg bg-white p-6 shadow">
            <h2 className="text-gray-500">Total Sales</h2>
            <p className="mt-3 text-3xl font-bold text-blue-600">
              ₹{totalSales.toLocaleString("en-IN")}
            </p>
          </div>
        )}

        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-gray-500">Paid Orders</h2>
          <p className="mt-3 text-3xl font-bold text-green-600">{paidOrders}</p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-gray-500">Cancelled Orders</h2>
          <p className="mt-3 text-3xl font-bold text-red-500">
            {cancelledOrders}
          </p>
        </div>

        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-gray-500">Returned Orders</h2>
          <p className="mt-3 text-3xl font-bold text-orange-500">
            {returnedOrders}
          </p>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
