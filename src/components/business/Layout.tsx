import { Outlet, useBlocker } from "react-router-dom";
import Sidebar from "./Sidebar";

const Layout = () => {
  const blocker = useBlocker(
    ({ historyAction, currentLocation, nextLocation }) =>
      historyAction === "POP" &&
      currentLocation.pathname.startsWith("/seller") &&
      !nextLocation.pathname.startsWith("/seller"),
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-6">
        <Outlet />
      </main>

      {blocker.state === "blocked" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="rounded-xl bg-white p-6 shadow-lg">
            <h2 className="text-xl font-bold">Navigation blocked</h2>

            <p className="my-4">
              You cannot leave the seller dashboard using the Back button.
            </p>

            <button
              onClick={() => blocker.reset()}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white"
            >
              Stay on dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
