import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import Sidebar from "./Sidebar";
import ThemeToggle from "./ThemeToggle";

export default function Layout() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4">
        <Sidebar />
        <main className="flex-1 space-y-4">
          <header className="glass p-4 flex justify-between items-center">
            <div>
              <p className="text-sm text-slate-300">Logged in as</p>
              <h1 className="text-lg font-semibold">{user?.name || "Guest"}</h1>
            </div>
            <ThemeToggle />
          </header>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

