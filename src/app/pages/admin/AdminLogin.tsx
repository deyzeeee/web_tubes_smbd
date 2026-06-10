import { FormEvent, useState } from "react";
import { Lock, Store, UserRound } from "lucide-react";
import { Navigate, useNavigate } from "react-router";
import { getAdminCredentials, isAdminLoggedIn, useAdminAuth } from "../../hooks/useAdminAuth";

export function AdminLogin() {
  const navigate = useNavigate();
  const { login } = useAdminAuth();
  const [username, setUsername] = useState(getAdminCredentials().username);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (isAdminLoggedIn()) return <Navigate to="/admin/dashboard" replace />;

  function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (login(username.trim(), password)) {
      navigate("/admin/dashboard", { replace: true });
    } else {
      setError("Username atau password admin salah. Cek .env kamu.");
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] px-4 py-10 flex items-center justify-center">
      <div className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-orange-100 bg-white shadow-2xl shadow-orange-950/10 grid md:grid-cols-2">
        <div className="relative hidden bg-slate-950 p-10 text-white md:block">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,122,0,0.45),transparent_32%),radial-gradient(circle_at_70%_80%,rgba(255,191,99,0.22),transparent_30%)]" />
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div>
              <div className="mb-8 grid h-14 w-14 place-items-center rounded-3xl bg-white/10 text-3xl backdrop-blur">🍢</div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-200">Admin Panel</p>
              <h1 className="mt-4 text-4xl font-black leading-tight">Kelola data UMKM tanpa buka kode lagi.</h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">Tambah, edit, dan hapus data presentasi langsung dari halaman admin. Nanti datanya tetap diarahkan ke NocoDB yang sama.</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
              <p className="text-sm font-bold">Demo login default</p>
              <p className="mt-1 text-xs text-white/70">Username: admin • Password: admin123</p>
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="p-6 md:p-10">
          <div className="mb-8 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-primary)] text-white"><Store className="h-6 w-6" /></div>
            <div>
              <h2 className="text-2xl font-black">Masuk Admin</h2>
              <p className="text-sm text-[var(--color-text-muted)]">StreetFood Gelap Nyawang</p>
            </div>
          </div>

          <label className="mb-2 block text-sm font-bold">Username</label>
          <div className="mb-4 flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/50 px-4 py-3">
            <UserRound className="h-5 w-5 text-[var(--color-primary)]" />
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full bg-transparent text-sm font-semibold outline-none" placeholder="admin" />
          </div>

          <label className="mb-2 block text-sm font-bold">Password</label>
          <div className="mb-4 flex items-center gap-3 rounded-2xl border border-orange-100 bg-orange-50/50 px-4 py-3">
            <Lock className="h-5 w-5 text-[var(--color-primary)]" />
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full bg-transparent text-sm font-semibold outline-none" placeholder="admin123" />
          </div>

          {error && <div className="mb-4 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">{error}</div>}

          <button className="w-full rounded-2xl bg-[var(--color-primary)] px-5 py-4 text-sm font-black text-white shadow-lg shadow-orange-500/20 transition hover:bg-[var(--color-primary-hover)]">Login ke Dashboard</button>
          <p className="mt-5 text-center text-xs text-[var(--color-text-muted)]">Untuk presentasi saja. Jangan pakai sebagai security production.</p>
        </form>
      </div>
    </div>
  );
}
