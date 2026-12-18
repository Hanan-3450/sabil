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
            className="lg:hidden p-1.5 rounded-xl text-[#4E635E] dark:text-[#94ACA6] hover:bg-white/60 dark:hover:bg-white/10 transition-colors cursor-pointer"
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
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#0F5C4C]/12 to-[#B88A3E]/12 dark:from-[#2BB896]/18 dark:to-[#E2B96F]/12 text-[#0F5C4C] dark:text-[#2BB896] border border-[#0F5C4C]/25 dark:border-[#2BB896]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
                    : "text-[#4E635E] dark:text-[#94ACA6] hover:bg-white/55 dark:hover:bg-white/5 hover:text-[#132622] dark:hover:text-[#EFF5F3] border border-transparent"
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="pt-4 border-t border-[#0F5C4C]/12 dark:border-[#E2B96F]/15 space-y-3">
        <div className="px-2">
          <p className="text-sm font-medium truncate">{user?.name}</p>
          <p className="text-xs text-[#4E635E] dark:text-[#94ACA6] truncate">
            {user?.email}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <ThemeToggle showLabel />
          <button
            onClick={handleLogout}
            className="p-2 rounded-xl border border-[#0F5C4C]/15 dark:border-[#E2B96F]/20 bg-white/55 dark:bg-white/5 text-[#4E635E] dark:text-[#94ACA6] hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-800/60 transition-colors cursor-pointer"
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
    <div className="min-h-screen flex bg-transparent relative overflow-x-hidden">
      {/* Ambient Emerald & Gold Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 left-1/4 h-96 w-96 rounded-full bg-[#0F5C4C]/12 dark:bg-[#2BB896]/12 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-10 h-96 w-96 rounded-full bg-[#B88A3E]/12 dark:bg-[#E2B96F]/12 blur-3xl -z-10"
      />

      {/* Desktop Frosted Glass Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 glass-panel border-y-0 border-l-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Frosted Glass Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 glass-panel border-y-0 border-l-0 transform transition-transform duration-200 lg:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 glass-panel border-x-0 border-t-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 -ml-2 rounded-xl text-[#132622] dark:text-[#EFF5F3] hover:bg-white/60 dark:hover:bg-white/10 transition-colors cursor-pointer"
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
