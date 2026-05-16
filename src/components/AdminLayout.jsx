import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/admin/documents", label: "Tài liệu" },
  { to: "/admin/transactions", label: "Giao dịch chờ duyệt" },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  const navLinkClass = ({ isActive }) =>
    `block px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? "bg-white/20 text-white"
        : "text-surface/90 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-surface flex">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-[220px] bg-sidebar text-surface flex flex-col transition-transform md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-5 border-b border-white/20">
          <p className="font-bold text-lg text-white">TaiLieuTLU</p>
          <p className="text-xs text-white/80 mt-1">Quản trị</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={navLinkClass}
              onClick={() => setSidebarOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/30 md:hidden"
          aria-label="Đóng menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 md:ml-[220px] flex flex-col min-h-screen">
        <header className="sticky top-0 z-20 bg-white border-b border-primary/15 px-4 md:px-6 py-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="md:hidden p-2 rounded-md hover:bg-surface text-primary"
              aria-label="Mở menu"
              onClick={() => setSidebarOpen(true)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-primary">Admin Panel</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-700 hidden sm:inline">
              {user?.name || user?.userName}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md px-4 py-2 text-sm font-medium text-primary border border-primary hover:bg-surface transition-colors"
            >
              Đăng xuất
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
