import { Link } from "react-router";
import { ArrowRight, Database, MenuSquare, RefreshCw, ShieldAlert, Store, Utensils } from "lucide-react";
import { useStreetFoodData } from "../../hooks/useStreetFoodData";

export function AdminDashboard() {
  const { umkm, menus, categories, payments, source, message, loading } = useStreetFoodData();

  const cards = [
    { label: "Total UMKM", value: umkm.length, icon: Store, href: "/admin/umkm" },
    { label: "Total Menu", value: menus.length, icon: MenuSquare, href: "/admin/menu" },
    { label: "Kategori", value: categories.length, icon: Utensils, href: "/admin/master" },
    { label: "Pembayaran", value: payments.length, icon: Database, href: "/admin/master" },
  ];

  return (
    <div className="space-y-6 pb-24 md:pb-0">
      <section className="overflow-hidden rounded-[2rem] bg-slate-950 p-6 text-white shadow-xl shadow-slate-950/10 md:p-8 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,122,0,0.5),transparent_35%),radial-gradient(circle_at_90%_10%,rgba(255,191,99,0.18),transparent_35%)]" />
        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-bold text-orange-100 backdrop-blur">
              {loading ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Database className="h-3.5 w-3.5" />}
              Source: {source === "nocodb" ? "NocoDB" : source === "mixed" ? "NocoDB + JSON backup" : "Dummy fallback"}
            </p>
            <h2 className="mt-5 text-3xl font-black md:text-5xl">Dashboard Admin</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">Kelola data UMKM, menu, dan master data untuk kebutuhan presentasi. Kalau NocoDB belum lengkap, UI tetap hidup memakai dummy fallback.</p>
          </div>
          <Link to="/admin/umkm" className="inline-flex w-fit items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-5 py-3 text-sm font-black text-white shadow-lg shadow-orange-500/25">
            Mulai Kelola <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {message && (
        <div className="flex items-start gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-black">Info koneksi</p>
            <p>{message}</p>
          </div>
        </div>
      )}

      <section className="grid gap-4 md:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} to={card.href} className="rounded-[1.5rem] border border-orange-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-950/5">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-orange-50 text-[var(--color-primary)]">
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-3xl font-black">{card.value}</p>
              <p className="mt-1 text-sm font-bold text-[var(--color-text-muted)]">{card.label}</p>
            </Link>
          );
        })}
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-[1.5rem] border border-orange-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-black">UMKM Terbaru</h3>
            <Link to="/admin/umkm" className="text-sm font-bold text-[var(--color-primary)]">Lihat semua</Link>
          </div>
          <div className="space-y-3">
            {umkm.slice(0, 5).map((item) => (
              <div key={item.id} className="flex items-center gap-3 rounded-2xl border border-orange-50 bg-orange-50/50 p-3">
                <img src={item.image} alt={item.name} className="h-12 w-12 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black">{item.name}</p>
                  <p className="truncate text-xs text-[var(--color-text-muted)]">{item.category} • {item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-orange-100 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-black">Menu Best Seller</h3>
            <Link to="/admin/menu" className="text-sm font-bold text-[var(--color-primary)]">Kelola menu</Link>
          </div>
          <div className="space-y-3">
            {menus.filter((item) => item.isBestSeller).slice(0, 5).map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-orange-50 bg-orange-50/50 p-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black">{item.name}</p>
                  <p className="truncate text-xs text-[var(--color-text-muted)]">{item.tasteCategory || "Rasa belum diisi"} • {item.foodType || "Jenis belum diisi"}</p>
                </div>
                <p className="shrink-0 text-xs font-black text-[var(--color-primary)]">{item.price}</p>
              </div>
            ))}
            {menus.filter((item) => item.isBestSeller).length === 0 && (
              <div className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-500">
                Belum ada menu best seller. Isi kolom best_seller di tabel MENU untuk menampilkan data di sini.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
