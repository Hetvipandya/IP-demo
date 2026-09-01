import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  X,
  Search,
  Filter,
  Download,
  CheckCircle,
  Users,
  Briefcase,
} from "lucide-react";
import * as XLSX from "xlsx";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const menu = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: <LayoutDashboard size={18} />,
    },
    {
      name: "All Applications",
      path: "/admin/pending-applications",
      icon: <FileText size={18} />,
    },
    {
      name: "Dealer Management",
      path: "/admin/dealer-management",
      icon: <ShieldCheck size={18} />,
    },
    {
      name: "Team Management",
      path: "/admin/Team-management",
      icon: <ShieldCheck size={18} />,
    },
  ];

  const pageTitle =
    menu.find(
      (item) =>
        location.pathname === item.path ||
        (item.path !== "/admin" && location.pathname.startsWith(item.path))
    )?.name || "Dashboard";

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* ================= DESKTOP TOP BAR ================= */}
      <header className="fixed left-0 right-0 top-0 z-40 hidden h-16 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-sm lg:flex lg:left-[260px]">
        <div className="flex h-full w-full items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-700">Admin Panel</span>
              <span className="hidden h-4 w-px bg-slate-300 sm:block" />
              <span className="text-sm font-semibold text-slate-900">{pageTitle}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </header>

      {/* ================= MOBILE HEADER ================= */}
      <div className="fixed left-0 right-0 top-0 z-30 flex h-16 items-center justify-between border-b bg-white/95 px-4 shadow-sm backdrop-blur-sm lg:hidden">
        <Link to="/" className="flex items-center">
          <img
            src="/assets/logo.png"
            alt="Griva Insurance"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <button
          type="button"
          onClick={() => setOpenMenu(!openMenu)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-gray-200 text-gray-700"
        >
          {openMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {openMenu && (
        <div className="fixed left-0 right-0 top-16 z-20 border-b bg-white px-4 py-4 shadow-sm lg:hidden">
          <ul className="space-y-1">
            {menu.map((item, i) => (
              <li key={i}>
                <Link
                  to={item.path}
                  onClick={() => setOpenMenu(false)}
                  className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium ${
                    location.pathname === item.path
                      ? "bg-[#234b9d] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}

            <li className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(false);
                  handleLogout();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-red-200 bg-red-50 py-3 text-sm font-medium text-red-600"
              >
                <LogOut size={17} />
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}

      {/* ================= SIDEBAR ================= */}
      <aside className="fixed left-0 top-0 hidden h-screen w-[260px] flex-col border-r bg-white shadow-sm lg:flex">

        {/* Logo */}
        <div className="flex h-20 items-center justify-center border-b bg-white/95 backdrop-blur-sm">
          <img
            src="/assets/logo.png"
            alt="Logo"
            className="h-12 w-auto object-contain"
          />
        </div>

        {/* Menu */}
        <div className="px-4 pt-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
            Menu
          </p>

          <ul className="space-y-1">
            {menu.map((item, i) => (
              <li key={i}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition ${
                    location.pathname === item.path
                      ? "bg-[#234b9d] text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Logout */}
        <div className="mt-auto border-t p-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-gray-200 bg-white py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="pt-20 lg:ml-[260px] lg:pt-20">
        <div className="p-4 md:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;