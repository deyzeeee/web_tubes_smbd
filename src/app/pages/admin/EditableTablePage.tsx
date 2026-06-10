import { FormEvent, useEffect, useMemo, useState } from "react";
import { AlertCircle, ChevronLeft, ChevronRight, Copy, Database, Edit3, Plus, RefreshCw, Save, Trash2, X } from "lucide-react";
import { adminCreateRecord, adminDeleteRecord, adminEditableFieldKeys, adminFetchRecords, adminTables, adminUpdateRecord, getAdminEnvVarName, getAdminTableUrl, type AdminTableName } from "../../services/adminNocodb";
import type { RawRecord } from "../../types/streetfood";
import { asNumber, asString, getRecordId, pickValue } from "../../utils/record";

const RECORDS_PER_PAGE = 10;
const systemKeys = new Set(["ncRecordId", "Record ID", "CreatedAt", "UpdatedAt", "created_at", "updated_at", "createdAt", "updatedAt", "fields", "Fields", "FIELDS", "id_fields", "idFields", "ID_FIELDS"]);


function relationIdFromValue(value: unknown) {
  if (value === undefined || value === null || value === "") return value;
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") return value;
  if (Array.isArray(value)) return value.map(relationIdFromValue).filter((item) => item !== undefined && item !== null && item !== "");

  if (typeof value === "object") {
    const record = value as RawRecord;
    const idFields = record.id_fields ?? record.idFields ?? record.ID_FIELDS;
    if (idFields && typeof idFields === "object" && !Array.isArray(idFields)) {
      const id = pickValue(idFields as RawRecord, ["Id", "ID", "id"]);
      if (id !== undefined && id !== null && id !== "") return id;
    }

    const id = pickValue(record, ["Id", "ID", "id", "id_umkm", "id_menu", "id_rasa", "id_jenis", "id_daerah", "id_mitra", "id_pembayaran", "id_hari", "id_jam"]);
    if (id !== undefined && id !== null && id !== "") return id;

    const label = pickValue(record, ["nama_umkm", "nama_menu", "nama_rasa", "nama_jenis", "nama_daerah", "nama_mitra", "nama_pembayaran", "Nama", "nama", "Title", "title"]);
    if (label !== undefined && label !== null && label !== "") return label;
  }

  return value;
}

function cleanValueForEdit(key: string, value: unknown) {
  if (key.startsWith("id_")) return relationIdFromValue(value);
  return value;
}

function displayKey(key: string) {
  if (key === "ncRecordId") return "Record ID";
  return key;
}

function stripSystemFields(record: RawRecord, table: AdminTableName) {
  const clean: RawRecord = {};
  const allowed = adminEditableFieldKeys[table] || [];

  for (const key of allowed) {
    const value = cleanValueForEdit(key, record[key]);
    if (value !== undefined) clean[key] = value;
  }

  return clean;
}

function safePreview(value: unknown) {
  if (value === undefined || value === null || value === "") return "-";
  if (typeof value === "object") {
    const clean = relationIdFromValue(value);
    if (typeof clean !== "object") return String(clean);
    return asString(clean, JSON.stringify(clean).slice(0, 80));
  }
  return String(value);
}

const templates: Record<AdminTableName, RawRecord> = {
  UMKM: {
    "id_umkm": 1,
    "nama_umkm": "Contoh Seblak Gelap Nyawang",
    "alamat": "Jl. Gelap Nyawang",
    "status_halal": "halal belum tersertifikasi",
    "id_daerah": "3",
    "foto UMKM": "",
  },
  MENU: {
    "id_menu": 1,
    "nama_menu": "Seblak Komplit",
    "harga": 15000,
    "best_seller": "Ya",
    "id_umkm": "1",
    "id_rasa": "3",
    "id_jenis": "1",
  },
  MITRA: { "id_mitra": 1, "nama_mitra": "GoFood" },
  UMKM_MITRA: { "id_umkm_mitra": 1, "link_umkm_mitra": "https://contoh-link.com", "id_umkm": "1", "id_mitra": "1" },
  KATEGORI_RASA: { "id_rasa": 1, "nama_rasa": "Pedas" },
  METODE_PEMBAYARAN: { "id_pembayaran": 1, "nama_pembayaran": "QRIS" },
  UMKM_PEMBAYARAN: { "id_umkm_pembayaran": 1, "id_umkm": "1", "id_pembayaran": "1" },
  DAERAH: { "id_daerah": "3", "nama_daerah": "Bandung" },
  JENIS_MAKANAN: { "id_jenis": "1", "nama_jenis": "Berkuah" },
  HARI: { "id_hari": 1, "nama_hari": "Senin" },
  JAM_OPERASIONAL: { "id_jam": 1, "jam_buka": "09:00:00", "jam_tutup": "21:00:00" },
  DETAIL_OPERASIONAL: { "id_detail": 1, "id_umkm": "1", "id_hari": "1", "id_jam": "1" },
  BAHAN_BAKU: { "id_bahan": 1, "nama_bahan": "Daging Ayam" },
  MENU_BAHAN: { "id_menu_bahan": 1, "id_menu": "1", "id_bahan": "1" },
};

const idKeys: Partial<Record<AdminTableName, string>> = {
  UMKM: "id_umkm",
  MENU: "id_menu",
  MITRA: "id_mitra",
  UMKM_MITRA: "id_umkm_mitra",
  KATEGORI_RASA: "id_rasa",
  METODE_PEMBAYARAN: "id_pembayaran",
  UMKM_PEMBAYARAN: "id_umkm_pembayaran",
  DAERAH: "id_daerah",
  JENIS_MAKANAN: "id_jenis",
  HARI: "id_hari",
  JAM_OPERASIONAL: "id_jam",
  DETAIL_OPERASIONAL: "id_detail",
  BAHAN_BAKU: "id_bahan",
  MENU_BAHAN: "id_menu_bahan",
};

function templateWithNextId(table: AdminTableName, records: RawRecord[]) {
  const template = { ...templates[table] };
  const idKey = idKeys[table];
  if (!idKey) return template;

  const maxId = records.reduce((max, record) => Math.max(max, asNumber(record[idKey], 0)), 0);
  if (maxId > 0) template[idKey] = maxId + 1;
  return template;
}

export function EditableTablePage({ table, title, subtitle }: { table: AdminTableName; title: string; subtitle: string }) {
  const tableInfo = adminTables.find((item) => item.key === table);
  const [records, setRecords] = useState<RawRecord[]>([]);
  const [selected, setSelected] = useState<RawRecord | null>(null);
  const [jsonText, setJsonText] = useState(() => JSON.stringify(templates[table], null, 2));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const envKey = getAdminEnvVarName(table);
  const apiUrl = useMemo(() => {
    try {
      return getAdminTableUrl(table);
    } catch (err) {
      return err instanceof Error ? err.message : "Endpoint belum siap";
    }
  }, [table]);

  const visibleKeys = useMemo(() => {
    const allowed = adminEditableFieldKeys[table] || [];
    const keys = ["ncRecordId", ...allowed.filter((key) => records.some((record) => record[key] !== undefined && record[key] !== null && record[key] !== ""))];
    return keys.slice(0, 8);
  }, [records, table]);

  const totalPages = Math.max(1, Math.ceil(records.length / RECORDS_PER_PAGE));
  const paginatedRecords = records.slice((currentPage - 1) * RECORDS_PER_PAGE, currentPage * RECORDS_PER_PAGE);

  async function load() {
    setLoading(true);
    setError("");
    try {
      const nextRecords = await adminFetchRecords(table);
      setRecords(nextRecords);
      setCurrentPage(1);
      if (!selected) setJsonText(JSON.stringify(templateWithNextId(table, nextRecords), null, 2));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Data gagal dimuat");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setSelected(null);
    setJsonText(JSON.stringify(templates[table], null, 2));
    load();
  }, [table]);

  function newRecord() {
    setSelected(null);
    setJsonText(JSON.stringify(templateWithNextId(table, records), null, 2));
    setSuccess("");
    setError("");
  }

  function editRecord(record: RawRecord) {
    setSelected(record);
    setJsonText(JSON.stringify(stripSystemFields(record, table), null, 2));
    setSuccess("");
    setError("");
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const parsed = JSON.parse(jsonText) as RawRecord;
      if (selected) {
        await adminUpdateRecord(table, selected, parsed);
        setSuccess("Record berhasil diupdate.");
      } else {
        await adminCreateRecord(table, parsed);
        setSuccess("Record baru berhasil ditambahkan.");
      }
      await load();
      setSelected(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan data. Pastikan JSON valid dan nama kolom sesuai NocoDB.");
    } finally {
      setSaving(false);
    }
  }

  async function removeRecord(record: RawRecord) {
    const id = getRecordId(record);
    if (!confirm(`Hapus record ${id || "ini"}?`)) return;
    setError("");
    setSuccess("");
    try {
      await adminDeleteRecord(table, record);
      setSuccess("Record berhasil dihapus.");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus data.");
    }
  }

  async function copyApiInfo() {
    await navigator.clipboard.writeText(`${envKey}=ISI_LINK_ENDPOINT_TABLE_${table}\nAPI aktif: ${apiUrl}`);
    setSuccess("Info endpoint berhasil dicopy.");
  }

  return (
    <div className="space-y-6 pb-24 md:pb-0">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--color-primary)]">{tableInfo?.label || table}</p>
          <h2 className="text-3xl font-black">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-text-muted)]">{subtitle}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={newRecord} className="inline-flex items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-4 py-3 text-sm font-black text-white shadow-lg shadow-orange-500/20">
            <Plus className="h-4 w-4" /> Tambah
          </button>
          <button onClick={load} className="inline-flex items-center gap-2 rounded-2xl border border-orange-100 bg-white px-4 py-3 text-sm font-black text-slate-600">
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-orange-100 bg-white p-4 text-xs text-slate-600 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0">
            <p className="font-black text-slate-900">Endpoint admin tabel ini</p>
            <p className="mt-1"><span className="font-black text-[var(--color-primary)]">{envKey}</span> dipakai untuk GET, POST, PATCH, DELETE.</p>
            <p className="mt-1 truncate font-mono text-[11px] text-slate-500">{apiUrl}</p>
            <p className="mt-1 text-[11px] text-slate-400">Token CRUD: VITE_NOCODB_ADMIN_TOKEN. Kalau kosong, sistem pakai VITE_NOCODB_TOKEN.</p>
          </div>
          <button type="button" onClick={copyApiInfo} className="inline-flex items-center gap-2 rounded-2xl border border-orange-100 px-3 py-2 font-black text-[var(--color-primary)]">
            <Copy className="h-4 w-4" /> Copy
          </button>
        </div>
      </div>

      {(error || success) && (
        <div className={`flex items-start gap-3 rounded-3xl border p-4 text-sm font-semibold ${error ? "border-red-100 bg-red-50 text-red-700" : "border-green-100 bg-green-50 text-green-700"}`}>
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{error || success}</span>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_420px]">
        <section className="overflow-hidden rounded-[1.5rem] border border-orange-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-orange-100 p-4">
            <div>
              <h3 className="font-black">Records</h3>
              <p className="text-xs text-[var(--color-text-muted)]">
                {records.length} data terbaca dari endpoint tabel • tampil {RECORDS_PER_PAGE} per halaman
              </p>
            </div>
            <Database className="h-5 w-5 text-[var(--color-primary)]" />
          </div>

          {loading ? (
            <div className="grid place-items-center p-12 text-sm font-bold text-[var(--color-text-muted)]">Memuat data...</div>
          ) : records.length === 0 ? (
            <div className="grid place-items-center p-12 text-center text-sm text-[var(--color-text-muted)]">
              <div>
                <p className="font-black text-slate-700">Belum ada data / endpoint belum diisi</p>
                <p className="mt-1">Isi URL tabel di .env atau coba tambah data baru.</p>
              </div>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="bg-orange-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      {visibleKeys.map((key) => <th key={key} className="px-4 py-3 font-black">{displayKey(key)}</th>)}
                      <th className="px-4 py-3 text-right font-black">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-orange-50">
                    {paginatedRecords.map((record, index) => (
                      <tr key={`${getRecordId(record) || index}`} className="hover:bg-orange-50/40">
                        {visibleKeys.map((key) => <td key={key} className="max-w-[220px] truncate px-4 py-3 font-semibold text-slate-600">{safePreview(record[key])}</td>)}
                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-2">
                            <button onClick={() => editRecord(record)} className="grid h-9 w-9 place-items-center rounded-xl bg-orange-50 text-[var(--color-primary)] hover:bg-orange-100" title="Edit JSON">
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button onClick={() => removeRecord(record)} className="grid h-9 w-9 place-items-center rounded-xl bg-red-50 text-red-600 hover:bg-red-100" title="Hapus">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-orange-100 p-4 text-sm font-semibold text-slate-600">
                  <button onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1} className="inline-flex items-center gap-2 rounded-full border border-orange-100 px-3 py-2 disabled:opacity-40">
                    <ChevronLeft className="h-4 w-4" /> Sebelumnya
                  </button>
                  <span>Halaman {currentPage} dari {totalPages}</span>
                  <button onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={currentPage === totalPages} className="inline-flex items-center gap-2 rounded-full border border-orange-100 px-3 py-2 disabled:opacity-40">
                    Berikutnya <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        <form onSubmit={submit} className="rounded-[1.5rem] border border-orange-100 bg-white p-5 shadow-sm lg:sticky lg:top-28 lg:self-start">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-black">{selected ? "Edit Record" : "Tambah Record"}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">Pakai JSON biar field-nya fleksibel mengikuti struktur tabel NocoDB kamu. Nama key harus sama dengan nama kolom.</p>
            </div>
            {selected && <button type="button" onClick={newRecord} className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 text-slate-500"><X className="h-4 w-4" /></button>}
          </div>

          <textarea value={jsonText} onChange={(e) => setJsonText(e.target.value)} spellCheck={false} className="h-[420px] w-full resize-none rounded-2xl border border-orange-100 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-orange-50 outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
          <button disabled={saving} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 text-sm font-black text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60">
            {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {selected ? "Simpan Perubahan" : "Tambah ke NocoDB"}
          </button>
        </form>
      </div>
    </div>
  );
}
