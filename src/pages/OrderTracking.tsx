import { Link, useLoaderData } from "react-router-dom";
import { ArrowLeft, Check, Package, Truck } from "lucide-react";

type SellerOrder = {
  _id: string;
  status: string;
  product?: { _id?: string; name?: string; images?: string[] } | string;
};

type Order = {
  _id: string;
  createdAt?: string;
  orderStatus?: string;
  paymentStatus?: string;
  paymentMethod?: string;
  totalAmount?: number;
  items?: Array<{ _id?: string; product?: string; name: string; image?: string; quantity: number; price: number; total?: number }>;
};

const statusSteps = ["pending", "confirmed", "processing", "shipped", "delivered"];

const OrderTracking = () => {
  const { order, sellerOrders } = useLoaderData() as { order: Order; sellerOrders: SellerOrder[] };
  const status = (order.orderStatus ?? "pending").toLowerCase();
  const currentStep = statusSteps.indexOf(status);
  const cancelled = ["cancelled", "returned"].includes(status);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link to="/orders" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"><ArrowLeft size={16} /> Back to My Orders</Link>
        <header className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Order tracking</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Order details</h1>
          <p className="mt-2 text-sm text-slate-600">Order {order._id} · Placed {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "date unavailable"}</p>
        </header>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <div><h2 className="text-lg font-semibold text-slate-900">Delivery progress</h2><p className="mt-1 text-sm capitalize text-slate-600">Current status: {status}</p></div>
            <span className="rounded-full bg-amber-100 px-3 py-1.5 text-sm font-semibold capitalize text-amber-900">{status}</span>
          </div>
          {cancelled ? (
            <p className="mt-6 rounded-lg bg-slate-100 p-4 text-sm capitalize text-slate-700">This order was {status}.</p>
          ) : (
            <ol className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-5">
              {statusSteps.map((step, index) => {
                const reached = currentStep >= index;
                return <li key={step} className="flex items-center gap-3 sm:flex-col sm:items-start">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${reached ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-400"}`}>{reached ? <Check size={18} /> : <Package size={17} />}</span>
                  <span className={`text-sm capitalize ${reached ? "font-semibold text-slate-900" : "text-slate-500"}`}>{step}</span>
                </li>;
              })}
            </ol>
          )}
          {status === "shipped" && <p className="mt-6 flex items-center gap-2 text-sm font-medium text-blue-800"><Truck size={18} /> Your order has been shipped.</p>}
        </section>

        {sellerOrders.length > 0 && <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-lg font-semibold text-slate-900">Seller updates</h2>
          <p className="mt-1 text-sm text-slate-600">Status for each item as reported by its seller.</p>
          <div className="mt-4 divide-y divide-slate-100">
            {sellerOrders.map((sellerOrder) => {
              const product = typeof sellerOrder.product === "object" ? sellerOrder.product : undefined;
              return <div key={sellerOrder._id} className="flex items-center justify-between gap-4 py-4">
                <span className="font-medium text-slate-800">{product?.name ?? "Order item"}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold capitalize text-slate-700">{sellerOrder.status.toLowerCase()}</span>
              </div>;
            })}
          </div>
        </section>}

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-lg font-semibold text-slate-900">Items in this order</h2>
          <div className="mt-3 divide-y divide-slate-100">
            {(order.items ?? []).map((item, index) => <div key={item._id ?? `${order._id}-${index}`} className="flex items-center gap-4 py-4">
              {item.image ? <img src={item.image} alt="" className="h-14 w-14 rounded-lg object-cover" /> : <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-slate-100 text-slate-400"><Package size={22} /></span>}
              <div className="min-w-0 flex-1"><p className="font-medium text-slate-900">{item.name}</p><p className="mt-1 text-sm text-slate-500">Quantity: {item.quantity}</p></div>
              <p className="font-semibold text-slate-800">₹{(item.total ?? item.price * item.quantity).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>)}
          </div>
          <div className="mt-2 flex justify-between border-t border-slate-200 pt-4 font-semibold text-slate-900"><span>Order total</span><span>₹{(order.totalAmount ?? 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></div>
        </section>
      </div>
    </main>
  );
};

export default OrderTracking;
