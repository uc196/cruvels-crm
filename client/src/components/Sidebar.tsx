
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navigation = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: "▪",
  },
  {
    name: "Customers",
    path: "/customers",
    icon: "◉",
  },
  {
    name: "Leads",
    path: "/leads",
    icon: "◌",
  },
  {
    name: "Opportunities",
    path: "/opportunities",
    icon: "◈",
  },
  {
    name: "Tasks",
    path: "/tasks",
    icon: "✓",
  },
  {
    name: "Activities",
    path: "/activities",
    icon: "◷",
  },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  const initials =
    user?.name
      ?.split(" ")
      .map((part) => part.charAt(0))
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  const roleLabel =
    user?.role === "ADMIN"
      ? "Administrator"
      : user?.role === "SALES_MANAGER"
        ? "Sales Manager"
        : "Sales Representative";

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex h-16 items-center border-b border-gray-200 px-6">
        <h1 className="text-xl font-bold text-gray-900">
          Cruvels
          <span className="text-indigo-600"> CRM</span>
        </h1>
      </div>

      {/* Navigation */}
      <nav className="space-y-1 p-4">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <span className="w-5 text-center">
              {item.icon}
            </span>

            {item.name}
          </NavLink>
        ))}

        {/* Admin Only */}
        {user?.role === "ADMIN" && (
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <span className="w-5 text-center">
              👥
            </span>

            User Management
          </NavLink>
        )}
      </nav>

      {/* Logged-in User */}
      <div className="absolute bottom-0 w-full border-t border-gray-200 p-4">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-600">
            {initials}
          </div>

          {/* User information */}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-gray-900">
              {user?.name || "User"}
            </p>

            <p className="truncate text-xs text-gray-500">
              {roleLabel}
            </p>
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={logout}
            title="Logout"
            aria-label="Logout"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
          >
            ↪
          </button>
        </div>
      </div>
    </aside>
  );
}

