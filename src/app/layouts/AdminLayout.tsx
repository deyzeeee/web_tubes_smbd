import { BarChart3, Database, Home, LogOut, MenuSquare, Settings, Store, UsersRound } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { useAdminAuth } from "../hooks/useAdminAuth";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: BarChart3 },
  { to: "/admin/umkm", label: "Kelola UMKM", icon: Store },
  { to: "/admin/menu", label: "Kelola Menu", icon: MenuSquare },
  { to: "/admin/master", label: "Data Master", icon: Database },
];

export function AdminLayout() {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#f6f2ed] text-[var(--color-text-main)]">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-orange-100 bg-white/90 p-5 shadow-sm backdrop-blur md:block">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--color-primary)] text-xl text-white shadow-lg shadow-orange-500/20">🍜</div>
          <div>
            <p className="text-sm font-black leading-tight">StreetFood Admin</p>
            <p className="text-xs text-[var(--color-text-muted)]">Gelap Nyawang</p>
          </div>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                    isActive ? "bg-[var(--color-primary)] text-white shadow-lg shadow-orange-500/20" : "text-slate-600 hover:bg-orange-50 hover:text-[var(--color-primary)]"
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="absolute bottom-5 left-5 right-5 space-y-2">
          <NavLink to="/" className="flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50 px-4 py-3 text-sm font-bold text-[var(--color-primary)]">
            <Home className="h-5 w-5" /> Lihat Web User
          </NavLink>
          <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold text-slate-500 hover:bg-red-50 hover:text-red-600">
            <LogOut className="h-5 w-5" /> Logout
          </button>
        </div>
      </aside>

      <div className="md:pl-72">
        <header className="sticky top-0 z-40 border-b border-orange-100 bg-white/85 px-4 py-4 backdrop-blur md:px-8">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">Mode Admin</p>
              <h1 className="text-xl font-black md:text-2xl">Panel Kelola Data</h1>
            </div>
            <div className="flex items-center gap-2">
              <NavLink to="/" className="hidden rounded-full border border-orange-100 bg-white px-4 py-2 text-sm font-bold text-slate-600 hover:text-[var(--color-primary)] md:inline-flex">
                User View
              </NavLink>
              <button onClick={handleLogout} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-bold text-white md:hidden">Logout</button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-8">
          <Outlet />
        </main>

        <nav className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-4 border-t border-orange-100 bg-white px-2 py-2 md:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `flex flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-bold ${isActive ? "text-[var(--color-primary)]" : "text-slate-500"}`}>
                <Icon className="h-5 w-5" />
                {item.label.replace("Kelola ", "")}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
