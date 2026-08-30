import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <main className="min-h-screen ml-64">
        <div className="px-6 py-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}