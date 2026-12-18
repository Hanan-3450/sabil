import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, LogOut, Menu, Settings, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <BrandLogo size="sm" />
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[#57534E] dark:text-[#9CA89C] hover:bg-[#FAF8F5] dark:hover:bg-[#0B0F0D] cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="space-y-1.5">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#8CA98C]/20 dark:bg-[#1A241A] text-[#7A2E6F] dark:text-[#8CA98C] border border-[#1A241A]/20 dark:border-[#3A4D3A]"
                    : "text-[#57534E] dark:text-[#9CA89C] hover:bg-[#FAF8F5] dark:hover:bg-[#0B0F0D] hover:text-[#0B0F0D] dark:hover:text-[#ECEAE4] border border-transparent"
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="pt-4 border-t border-[#E7E5E4] dark:border-[#2A362A] space-y-3">
        <div className="px-2">
          <p className="text-sm font-medium truncate">{user?.name}</p>
          <p className="text-xs text-[#57534E] dark:text-[#9CA89C] truncate">
            {user?.email}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <ThemeToggle showLabel />
          <button
            onClick={handleLogout}
            className="p-2 rounded-lg border border-[#E7E5E4] dark:border-[#2A362A] text-[#57534E] dark:text-[#9CA89C] hover:text-red-600 dark:hover:text-red-400 hover:bg-[#FAF8F5] dark:hover:bg-[#0B0F0D] transition-colors cursor-pointer"
            title="Sign out"
            aria-label="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FAF8F5] dark:bg-[#0B0F0D]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-[#E7E5E4] dark:border-[#2A362A] bg-white/60 dark:bg-[#141C16]/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(122,46,111,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/60 dark:bg-[#141C16]/55 backdrop-blur-xl shadow-[0_8px_32px_rgba(122,46,111,0.07),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_10px_36px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] border-r border-[#E7E5E4] dark:border-[#2A362A] transform transition-transform duration-200 lg:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b border-[#E7E5E4] dark:border-[#2A362A] bg-white/60 backdrop-blur-xl dark:bg-[#141C16]/60 backdrop-blur-xl backdrop-blur-sm">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 -ml-2 rounded-lg text-[#0B0F0D] dark:text-[#ECEAE4] hover:bg-[#FAF8F5] dark:hover:bg-[#0B0F0D] cursor-pointer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <BrandLogo size="sm" />
          <ThemeToggle />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}