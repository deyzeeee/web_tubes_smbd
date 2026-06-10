import { useState } from "react";
import { adminTables, type AdminTableName } from "../../services/adminNocodb";
import { EditableTablePage } from "./EditableTablePage";

const masterTables = adminTables.filter((item) => !["UMKM", "MENU"].includes(item.key));

export function AdminMaster() {
  const [active, setActive] = useState<AdminTableName>("KATEGORI_RASA");
  const selected = adminTables.find((item) => item.key === active);

  return (
    <div className="space-y-5">
      <div className="rounded-[1.5rem] border border-orange-100 bg-white p-4 shadow-sm">
        <p className="mb-3 text-sm font-black">Pilih Tabel Master</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {masterTables.map((item) => (
            <button
              key={item.key}
              onClick={() => setActive(item.key)}
              className={`shrink-0 rounded-2xl border px-4 py-2 text-sm font-black transition ${active === item.key ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-orange-100 bg-orange-50 text-slate-600 hover:text-[var(--color-primary)]"}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <EditableTablePage
        table={active}
        title={`Kelola ${selected?.label || active}`}
        subtitle={selected?.description || "Kelola data master pendukung."}
      />
    </div>
  );
}
