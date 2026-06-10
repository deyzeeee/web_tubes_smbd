import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Share2, Heart, Star, MapPin, Clock, Info, ShieldCheck, CheckCircle2, CreditCard, Truck, Database } from "lucide-react";
import { useStreetFoodData } from "../hooks/useStreetFoodData";

export function UMKMDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { umkm: list, source, message, loading } = useStreetFoodData();
  const umkm = list.find((item) => item.id === id);

  if (!umkm && loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-base)]">
        <div className="bg-white px-6 py-4 rounded-2xl border border-[var(--color-border-subtle)] shadow-sm text-sm font-semibold">
          Mengambil data UMKM...
        </div>
      </div>
    );
  }

  if (!umkm) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-base)]">
        <div className="text-center bg-white p-8 rounded-3xl border border-[var(--color-border-subtle)] shadow-sm">
          <h2 className="text-2xl font-bold mb-4">UMKM Tidak Ditemukan</h2>
          <p className="text-[var(--color-text-muted)] text-sm mb-6">Data yang kamu buka mungkin belum ada di NocoDB atau ID-nya berubah.</p>
          <button onClick={() => navigate("/")} className="text-[var(--color-primary)] font-semibold">Kembali ke Beranda</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] pb-24 md:pb-8 flex flex-col md:flex-row gap-0 md:gap-8 max-w-6xl mx-auto md:pt-8 md:px-6">
      <div className="fixed top-0 w-full z-50 p-4 flex justify-between items-center md:hidden pointer-events-none">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-sm pointer-events-auto">
          <ArrowLeft className="w-5 h-5 text-[var(--color-text-main)]" />
        </button>
        <div className="flex gap-2 pointer-events-auto">
          <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-sm">
            <Share2 className="w-5 h-5 text-[var(--color-text-main)]" />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-sm">
            <Heart className="w-5 h-5 text-[var(--color-text-main)]" />
          </button>
        </div>
      </div>

      <div className="hidden md:block absolute top-6 left-6">
        <button onClick={() => navigate("/")} className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[var(--color-border-subtle)] shadow-sm text-sm font-semibold hover:text-[var(--color-primary)] transition-colors">
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
      </div>

      <div className="w-full md:w-1/2 md:rounded-3xl overflow-hidden relative h-[350px] md:h-[560px] shrink-0 md:sticky md:top-8">
        <img src={umkm.image} alt={umkm.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className={`absolute bottom-6 left-4 md:bottom-6 md:left-6 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm backdrop-blur-sm border border-white/20 flex items-center gap-2 ${umkm.isOpen ? "bg-[var(--color-secondary)] text-[var(--color-secondary-text)]" : "bg-gray-100 text-gray-500"}`}>
          <span className={`w-2 h-2 rounded-full ${umkm.isOpen ? "bg-[var(--color-secondary-text)] animate-pulse" : "bg-gray-400"}`} />
          {umkm.isOpen ? "Buka Sekarang" : "Sedang Tutup"}
        </div>
      </div>

      <div className="w-full md:w-1/2 bg-white md:bg-transparent -mt-6 md:mt-0 relative rounded-t-3xl md:rounded-none px-5 py-8 md:p-0 flex flex-col gap-6 shadow-[0_-8px_20px_rgba(0,0,0,0.05)] md:shadow-none z-10">
        <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)] bg-white/80 border border-[var(--color-border-subtle)] rounded-full px-3 py-1.5 w-fit">
          <Database className="w-3.5 h-3.5" />
          Source: {source === "nocodb" ? "NocoDB" : source === "mixed" ? "NocoDB + JSON backup" : "Dummy fallback"}{message ? ` — ${message}` : ""}
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-1 bg-[var(--color-accent-beige)] rounded-md text-[var(--color-text-muted)]">
              {umkm.category}
            </span>
            {umkm.jenisMakanan && (
              <span className="text-xs font-semibold px-2.5 py-1 bg-orange-50 text-[var(--color-primary)] rounded-md">
                {umkm.jenisMakanan}
              </span>
            )}
            {umkm.halal && (
              <span className="text-xs font-semibold px-2.5 py-1 bg-green-50 text-green-700 rounded-md flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Halal
              </span>
            )}
            <div className="ml-auto flex items-center gap-1 bg-orange-50 text-[var(--color-primary)] px-2.5 py-1 rounded-md">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-bold">{umkm.rating}</span>
            </div>
          </div>

          <h1 className="text-3xl font-bold leading-tight mb-2">{umkm.name}</h1>
          <p className="text-2xl font-bold text-[var(--color-primary)]">{umkm.price}</p>
        </div>

        <div className="flex flex-col gap-3 py-4 border-y border-[var(--color-border-subtle)]">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[var(--color-text-muted)] mt-0.5" />
            <div>
              <p className="text-sm font-semibold">Lokasi Stand</p>
              <p className="text-sm text-[var(--color-text-muted)]">{umkm.area || "Jln Gelap Nyawang"} ({umkm.distance})</p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">Koordinat: {umkm.lat.toFixed(5)}, {umkm.lng.toFixed(5)}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-[var(--color-text-muted)] mt-0.5" />
            <div>
              <p className="text-sm font-semibold">Jam Operasional</p>
              <p className="text-sm text-[var(--color-text-muted)]">{umkm.openTime}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <Info className="w-4 h-4 text-[var(--color-primary)]" /> Tentang UMKM Ini
          </h3>
          <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{umkm.description}</p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Menu Andalan</h3>
          <div className="flex flex-col gap-2">
            {(umkm.favoriteMenu.length ? umkm.favoriteMenu : ["Lengkapi data menu di tabel MENU"]).map((menu, idx) => (
              <div key={`${menu}-${idx}`} className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] bg-[var(--color-bg-base)] px-4 py-2.5 rounded-xl border border-[var(--color-border-subtle)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)]" />
                {menu}
              </div>
            ))}
          </div>
        </div>

        {umkm.menus.length > 0 && (
          <div>
            <h3 className="font-bold mb-3">Daftar Menu dari Tabel MENU</h3>
            <div className="grid gap-2 max-h-[360px] overflow-y-auto pr-1">
              {umkm.menus.map((menu) => (
                <div key={menu.id} className="flex items-center justify-between gap-3 bg-white border border-[var(--color-border-subtle)] rounded-xl px-4 py-3">
                  <div>
                    <span className="text-sm font-semibold">{menu.name}</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {menu.tasteCategory && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-[var(--color-primary)]">{menu.tasteCategory}</span>}
                      {menu.foodType && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-50 text-slate-600">{menu.foodType}</span>}
                      {menu.isBestSeller && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-50 text-green-700">Best seller</span>}
                    </div>
                  </div>
                  <span className="text-sm text-[var(--color-primary)] font-bold whitespace-nowrap">{menu.price || "Rp -"}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[var(--color-bg-base)] p-4 rounded-xl border border-[var(--color-border-subtle)]">
            <h4 className="text-xs font-bold text-[var(--color-text-muted)] mb-2 uppercase tracking-wider flex items-center gap-1.5"><Truck className="w-3.5 h-3.5" /> Mitra</h4>
            <div className="flex flex-wrap gap-2">
              {umkm.delivery.map((del) => (
                <span key={del} className="text-xs font-semibold px-2 py-1 bg-white border border-[var(--color-border-subtle)] rounded-md shadow-sm">{del}</span>
              ))}
            </div>
          </div>
          <div className="bg-[var(--color-bg-base)] p-4 rounded-xl border border-[var(--color-border-subtle)]">
            <h4 className="text-xs font-bold text-[var(--color-text-muted)] mb-2 uppercase tracking-wider flex items-center gap-1.5"><CreditCard className="w-3.5 h-3.5" /> Pembayaran</h4>
            <div className="flex flex-wrap gap-2">
              {umkm.payment.map((pay) => (
                <span key={pay} className="text-xs font-semibold px-2 py-1 bg-white border border-[var(--color-border-subtle)] rounded-md shadow-sm">{pay}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-[var(--color-border-subtle)] p-4 md:p-6 pb-6 z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] md:relative md:border-none md:shadow-none md:bg-transparent md:p-0">
        <button className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-bold text-lg py-4 rounded-2xl shadow-lg shadow-orange-500/30 transition-all active:scale-[0.98]">
          Pesan / Cek Langsung
        </button>
      </div>
    </div>
  );
}
