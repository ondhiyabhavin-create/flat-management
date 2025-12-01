import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import UserDropdown from "../UserDropdown";
import ThemeToggle from "../ui/ThemeToggle";

const getMenuItems = (basePath) => {
  if (basePath === "/owner/flat-dashboard") {
    return [
      { path: "/owner/flat-dashboard", label: "Dashboard", icon: "📊" },
      {
        path: "/owner/flat-dashboard/complaints",
        label: "Complaints",
        icon: "📝",
      },
      { path: "/owner/flat-dashboard/tenants", label: "Tenants", icon: "👥" },
    ];
  }
  return [
    { path: "/flat-dashboard", label: "Dashboard", icon: "📊" },
    { path: "/flat-dashboard/flats", label: "Flats", icon: "🏠" },
    { path: "/flat-dashboard/maintenance", label: "Maintenance", icon: "🔧" },
    { path: "/flat-dashboard/guests", label: "Guests", icon: "👥" },
    { path: "/flat-dashboard/reports", label: "Reports", icon: "📈" },
  ];
};

export default function DashboardLayout({
  children,
  basePath = "/flat-dashboard",
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = getMenuItems(basePath);

  const isActive = (path) => {
    if (path === basePath) {
      return location.pathname === basePath;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-[var(--color-bg-secondary)] overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: sidebarOpen ? 0 : -280 }}
        transition={{ duration: 0.3 }}
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-[var(--color-bg-primary)] border-r border-[var(--color-border)] flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
        style={{ width: "280px" }}
      >
        {/* Sidebar Header */}
        <div className="h-16 border-b border-[var(--color-border)] flex items-center justify-between px-6">
          <Link to={basePath} className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[var(--color-text-primary)]">
              {basePath === "/owner/flat-dashboard"
                ? "Flat Owner"
                : "Flat Management"}
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-[var(--color-bg-secondary)]"
          >
            <svg
              className="w-6 h-6 text-[var(--color-text-primary)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-4">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? "bg-black text-white"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
        </nav>
      </motion.aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        {/* Top Bar */}
        <header className="h-16 bg-[var(--color-bg-primary)] border-b border-[var(--color-border)] flex items-center justify-between px-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-[var(--color-bg-secondary)]"
          >
            <svg
              className="w-6 h-6 text-[var(--color-text-primary)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <UserDropdown />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-[var(--color-bg-secondary)]">
          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
