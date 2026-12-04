import { Link } from "react-router-dom";
import { LayoutDashboard, ShoppingBag } from "lucide-react";

const AdminLoginChoice = () => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <section className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">Admin sign in</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Where would you like to go?</h1>
        <p className="mt-3 text-slate-600">Choose the admin dashboard or continue to the storefront.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Link
            to="/admin/dashboard"
            className="group rounded-xl border border-blue-200 bg-blue-50 p-6 transition hover:border-blue-400 hover:bg-blue-100 focus:outline-none focus:ring-4 focus:ring-blue-100"
          >
            <LayoutDashboard className="text-blue-700" size={28} aria-hidden="true" />
            <h2 className="mt-4 text-lg font-semibold text-slate-900">Admin Dashboard</h2>
            <p className="mt-2 text-sm text-slate-600">Manage the store, orders, products, and users.</p>
            <span className="mt-5 inline-block font-semibold text-blue-700">Open dashboard →</span>
          </Link>

          <Link
            to="/"
            className="group rounded-xl border border-amber-200 bg-amber-50 p-6 transition hover:border-amber-400 hover:bg-amber-100 focus:outline-none focus:ring-4 focus:ring-amber-100"
          >
            <ShoppingBag className="text-amber-700" size={28} aria-hidden="true" />
            <h2 className="mt-4 text-lg font-semibold text-slate-900">Visit the Website</h2>
            <p className="mt-2 text-sm text-slate-600">Browse the storefront and shop as a customer.</p>
            <span className="mt-5 inline-block font-semibold text-amber-800">Go to website →</span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AdminLoginChoice;
