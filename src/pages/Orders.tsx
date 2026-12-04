import { Link, useLoaderData } from "react-router-dom";
import { Package, PackageCheck } from "lucide-react";

type OrderItem = {
  _id?: string;
  product?: { name?: string; images?: string[]; image?: string } | string;
  image?: string;
  name?: string;
  quantity?: number;
  price?: number;
};

type CustomerOrder = {
  _id: string;
  orderNumber?: string;
  status?: string;
  orderStatus?: string;
  paymentStatus?: string;
  totalAmount?: number;
  createdAt?: string;
  items?: OrderItem[];
  products?: OrderItem[];
};

const formatPrice = (amount?: number) =>
  `₹${(amount ?? 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const Orders = () => {
  const { orders = [], error } = useLoaderData() as {
    orders: CustomerOrder[];
    error?: string;
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Your account</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">My Orders</h1>
          <p className="mt-2 text-slate-600">View your purchases and check their latest status.</p>
        </div>

        {error ? (
          <div role="alert" className="rounded-xl border border-red-200 bg-white p-6 text-red-700">{error}</div>
        ) : orders.length === 0 ? (
          <section className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">
            <Package className="mx-auto text-slate-400" size={40} aria-hidden="true" />
            <h2 className="mt-4 text-xl font-semibold text-slate-900">No orders yet</h2>
            <p className="mt-2 text-slate-600">When you place an order, it will appear here.</p>
            <Link to="/products" className="mt-6 inline-flex rounded-lg bg-amber-400 px-5 py-3 font-semibold text-slate-900 transition hover:bg-amber-500">
              Start shopping
            </Link>
          </section>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const items = order.items ?? order.products ?? [];
              const status = order.orderStatus ?? order.status ?? "Processing";

              return (
                <Link key={order._id} to={`/orders/${order._id}`} className="block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-amber-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-amber-500">
                  <div className="flex flex-col gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="grid gap-3 sm:grid-cols-3 sm:gap-8">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Order placed</p>
                        <p className="mt-1 text-sm font-semibold text-slate-800">{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "—"}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Order number</p>
                        <p className="mt-1 break-all text-sm font-semibold text-slate-800">{order.orderNumber ?? order._id}</p>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Total</p>
                        <p className="mt-1 text-sm font-semibold text-slate-800">{formatPrice(order.totalAmount)}</p>
                      </div>
                    </div>
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-100 px-3 py-1.5 text-sm font-semibold capitalize text-amber-900">
                      <PackageCheck size={16} aria-hidden="true" /> {status}
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100 px-5">
                    {items.length ? items.map((item, index) => {
                      const product = typeof item.product === "object" ? item.product : undefined;
                      const name = product?.name ?? item.name ?? (typeof item.product === "string" ? "Product" : "Order item");
                      const image = item.image ?? product?.images?.[0] ?? product?.image;
                      return (
                        <div key={item._id ?? `${order._id}-${index}`} className="flex items-center gap-4 py-4">
                          {image ? <img src={image} alt="" className="h-16 w-16 rounded-lg border border-slate-200 object-cover" /> : <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-slate-100 text-slate-400"><Package size={24} aria-hidden="true" /></div>}
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-slate-900">{name}</p>
                            <p className="mt-1 text-sm text-slate-500">Quantity: {item.quantity ?? 1}</p>
                          </div>
                          {item.price != null && <p className="text-sm font-semibold text-slate-800">{formatPrice(item.price)}</p>}
                        </div>
                      );
                    }) : <p className="py-5 text-sm text-slate-500">Order details are unavailable.</p>}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default Orders;
