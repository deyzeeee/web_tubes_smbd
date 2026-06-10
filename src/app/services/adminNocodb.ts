import { getDirectTableUrl, getNocoConfig, getTableIdentifier, getTableLimit, getTablePageSize } from "../config/nocodb";
import { clearStreetFoodDataCache } from "./nocodb";
import type { NocoTableKey, RawRecord } from "../types/streetfood";
import { asString, flattenNocoRecord, getRecordId, pickValue } from "../utils/record";

export type AdminTableName = NocoTableKey;

export const adminTables: { key: AdminTableName; label: string; description: string }[] = [
  { key: "UMKM", label: "UMKM", description: "Data utama tenant / stand street food" },
  { key: "MENU", label: "Menu", description: "Daftar menu, harga, best seller, dan relasi ke UMKM" },
  { key: "MITRA", label: "Mitra", description: "GoFood, GrabFood, ShopeeFood, dan partner lainnya" },
  { key: "UMKM_MITRA", label: "UMKM - Mitra", description: "Relasi UMKM dengan mitra delivery beserta link" },
  { key: "KATEGORI_RASA", label: "Kategori Rasa", description: "Asin, manis, pedas, gurih, dll" },
  { key: "JENIS_MAKANAN", label: "Jenis Makanan", description: "Berkuah, kering/goreng, bakar/panggang, minuman, dll" },
  { key: "METODE_PEMBAYARAN", label: "Metode Pembayaran", description: "Cash/Tunai, QRIS, transfer, e-wallet" },
  { key: "UMKM_PEMBAYARAN", label: "UMKM - Pembayaran", description: "Relasi UMKM dengan metode pembayaran" },
  { key: "DAERAH", label: "Daerah", description: "Master daerah / area" },
  { key: "HARI", label: "Hari", description: "Master hari operasional" },
  { key: "JAM_OPERASIONAL", label: "Jam Operasional", description: "Master jam buka dan jam tutup" },
  { key: "DETAIL_OPERASIONAL", label: "Detail Operasional", description: "Relasi UMKM, hari, dan jam operasional" },
  { key: "BAHAN_BAKU", label: "Bahan Baku", description: "Master bahan baku menu" },
  { key: "MENU_BAHAN", label: "Menu - Bahan", description: "Relasi menu dan bahan baku" },
];

const env = import.meta.env as Record<string, string | undefined>;

function adminToken() {
  return env.VITE_NOCODB_ADMIN_TOKEN || env.VITE_NOCODB_TOKEN || "";
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cleanUrl(url: string) {
  const parsed = new URL(url, window.location.origin);
  parsed.searchParams.delete("page");
  parsed.searchParams.delete("offset");
  parsed.searchParams.delete("limit");
  parsed.searchParams.delete("pageSize");
  parsed.searchParams.delete("viewId");
  return parsed;
}

export function getAdminEnvVarName(table: NocoTableKey) {
  return `VITE_NOCODB_URL_${table}`;
}

function baseTableUrl(table: NocoTableKey) {
  const config = getNocoConfig();
  const directUrl = getDirectTableUrl(table);
  const tableIdentifier = encodeURIComponent(getTableIdentifier(table));

  if (directUrl) return cleanUrl(directUrl);
  if (!config.baseUrl) throw new Error(`URL tabel ${table} belum diisi. Isi ${getAdminEnvVarName(table)} di .env / Vercel Environment Variables.`);

  switch (config.apiMode) {
    case "v2":
      return cleanUrl(`${config.baseUrl}/api/v2/tables/${tableIdentifier}/records`);
    case "v2-base":
      if (!config.baseId) throw new Error("VITE_NOCODB_BASE_ID wajib diisi untuk mode v2-base");
      return cleanUrl(`${config.baseUrl}/api/v2/bases/${encodeURIComponent(config.baseId)}/tables/${tableIdentifier}/records`);
    case "v3":
      if (!config.baseId) throw new Error("VITE_NOCODB_BASE_ID wajib diisi untuk mode v3");
      return cleanUrl(`${config.baseUrl}/api/v3/data/${encodeURIComponent(config.baseId)}/${tableIdentifier}/records`);
    case "direct":
      throw new Error(`Mode direct aktif, tapi ${getAdminEnvVarName(table)} belum diisi.`);
    case "v1":
    default:
      if (!config.projectName) throw new Error("VITE_NOCODB_PROJECT_NAME wajib diisi untuk mode v1");
      return cleanUrl(`${config.baseUrl}/api/v1/db/data/v1/${encodeURIComponent(config.projectName)}/${tableIdentifier}`);
  }
}

function getPageUrl(table: NocoTableKey, page: number, pageSize: number) {
  const config = getNocoConfig();
  const url = baseTableUrl(table);
  if (config.apiMode === "v1" || config.apiMode === "v2" || config.apiMode === "v2-base") {
    url.searchParams.set("limit", String(pageSize));
    url.searchParams.set("offset", String((page - 1) * pageSize));
  } else {
    url.searchParams.set("pageSize", String(pageSize));
    url.searchParams.set("page", String(page));
  }
  return url.toString();
}

export function getAdminTableUrl(table: NocoTableKey) {
  return getPageUrl(table, 1, getTablePageSize(table));
}

function baseRecordsUrl(table: NocoTableKey) {
  return baseTableUrl(table).toString().replace(/\/$/, "");
}

function isV3Table(table: NocoTableKey) {
  const config = getNocoConfig();
  const url = baseRecordsUrl(table);
  return config.apiMode === "v3" || url.includes("/api/v3/");
}

function headers() {
  const token = adminToken();
  const result: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
  if (token) {
    result["xc-token"] = token;
    result.Authorization = `Bearer ${token}`;
  }
  return result;
}

function notifyStreetFoodDataChanged() {
  clearStreetFoodDataCache();

  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem("streetfood:user-bundle:v9");
    } catch {
      // ignore
    }

    window.dispatchEvent(new CustomEvent("streetfood:data-changed"));
  }
}

function extractRecords(payload: unknown): RawRecord[] {
  if (Array.isArray(payload)) return payload.map((item) => flattenNocoRecord(item as RawRecord));
  if (!payload || typeof payload !== "object") return [];
  const obj = payload as Record<string, unknown>;
  const candidates = [obj.list, obj.records, obj.data, obj.rows];
  for (const candidate of candidates) {
    if (Array.isArray(candidate)) return candidate.map((item) => flattenNocoRecord(item as RawRecord));
  }
  return [];
}

function isLastPage(payload: unknown, rows: RawRecord[], pageSize: number) {
  if (!payload || typeof payload !== "object") return rows.length < pageSize;
  const obj = payload as Record<string, unknown>;
  const info = (obj.pageInfo || obj.PageInfo || obj.pagination || obj.meta) as Record<string, unknown> | undefined;
  if (info) {
    if (info.isLastPage === true || info.isLast === true || info.hasNextPage === false || info.hasMore === false) return true;
    const page = Number(info.page ?? info.currentPage);
    const totalPages = Number(info.totalPages ?? info.pageCount);
    if (Number.isFinite(page) && Number.isFinite(totalPages) && page >= totalPages) return true;
  }
  return rows.length < pageSize;
}

function dedupeKey(table: NocoTableKey, row: RawRecord) {
  const id = getRecordId(row);
  const business = asString(pickValue(row, [
    "id_umkm", "id_menu", "id_rasa", "id_jenis", "id_daerah", "id_mitra", "id_pembayaran", "id_hari", "id_jam", "id_detail", "id_bahan", "id_menu_bahan", "id_umkm_pembayaran", "id_umkm_mitra",
  ]));
  return `${table}:${id || business || JSON.stringify(row).slice(0, 80)}`;
}

function errorText(status: number, statusText: string, body: string) {
  return `${status}${statusText ? ` ${statusText}` : ""}${body ? ` — ${body}` : ""}`;
}

async function request(url: string, init: RequestInit) {
  const response = await fetch(url, init);
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(errorText(response.status, response.statusText, text));
  }
  if (response.status === 204) return null;
  return response.json().catch(() => null);
}

async function requestWithFallback(variants: { url: string; init: RequestInit; label: string }[]) {
  const errors: string[] = [];

  for (const variant of variants) {
    try {
      return await request(variant.url, variant.init);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      errors.push(`${variant.label}: ${message}`);

      // 401/403 biasanya token/permission, jadi format lain tidak akan membantu.
      if (message.startsWith("401") || message.startsWith("403")) break;
    }
  }

  throw new Error(errors.join("\n"));
}


export const adminEditableFieldKeys: Partial<Record<AdminTableName, string[]>> = {
  UMKM: ["id_umkm", "nama_umkm", "alamat", "status_halal", "id_daerah", "foto UMKM"],
  MENU: ["id_menu", "nama_menu", "harga", "best_seller", "id_umkm", "id_rasa", "id_jenis"],
  MITRA: ["id_mitra", "nama_mitra"],
  UMKM_MITRA: ["id_umkm_mitra", "link_umkm_mitra", "id_umkm", "id_mitra"],
  KATEGORI_RASA: ["id_rasa", "nama_rasa"],
  JENIS_MAKANAN: ["id_jenis", "nama_jenis"],
  METODE_PEMBAYARAN: ["id_pembayaran", "nama_pembayaran"],
  UMKM_PEMBAYARAN: ["id_umkm_pembayaran", "id_umkm", "id_pembayaran"],
  DAERAH: ["id_daerah", "nama_daerah"],
  HARI: ["id_hari", "nama_hari"],
  JAM_OPERASIONAL: ["id_jam", "jam_buka", "jam_tutup"],
  DETAIL_OPERASIONAL: ["id_detail", "id_umkm", "id_hari", "id_jam"],
  BAHAN_BAKU: ["id_bahan", "nama_bahan"],
  MENU_BAHAN: ["id_menu_bahan", "id_menu", "id_bahan"],
};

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

    const direct = pickValue(record, ["Id", "ID", "id", "id_umkm", "id_menu", "id_rasa", "id_jenis", "id_daerah", "id_mitra", "id_pembayaran", "id_hari", "id_jam"]);
    if (direct !== undefined && direct !== null && direct !== "") return direct;
  }

  return value;
}

function cleanEditableValue(key: string, value: unknown) {
  if (key.startsWith("id_")) return relationIdFromValue(value);

  // NocoDB lookup/link display columns sering berupa object/array.
  // Kolom non-ID yang editable di project ini berbentuk string/number/boolean/null saja.
  if (Array.isArray(value)) return undefined;
  if (value && typeof value === "object") return undefined;

  return value;
}

function unwrapFields(input: RawRecord): RawRecord {
  const maybeFields = input.fields ?? input.Fields ?? input.FIELDS;
  if (maybeFields && typeof maybeFields === "object" && !Array.isArray(maybeFields)) return maybeFields as RawRecord;

  const maybeRecords = input.records ?? input.Records ?? input.RECORDS;
  if (Array.isArray(maybeRecords) && maybeRecords.length > 0) {
    const first = maybeRecords[0] as RawRecord;
    const firstFields = first.fields ?? first.Fields ?? first.FIELDS;
    if (firstFields && typeof firstFields === "object" && !Array.isArray(firstFields)) return firstFields as RawRecord;
    return first;
  }

  return input;
}


function cleanFields(table: AdminTableName, input: RawRecord) {
  const raw = unwrapFields(input);
  const clean: RawRecord = {};
  const allowed = adminEditableFieldKeys[table];
  const blocked = new Set(["ncRecordId", "Record ID", "record_id", "_id", "Id", "ID", "id", "CreatedAt", "UpdatedAt", "createdAt", "updatedAt", "created_at", "updated_at", "fields", "Fields", "FIELDS", "id_fields", "idFields", "ID_FIELDS"]);

  const entries = allowed?.length
    ? allowed.map((key) => [key, raw[key]] as [string, unknown])
    : Object.entries(raw);

  for (const [key, value] of entries) {
    if (blocked.has(key)) continue;
    if (value === undefined) continue;

    const cleanValue = cleanEditableValue(key, value);
    if (cleanValue === undefined) continue;

    clean[key] = cleanValue;
  }

  return clean;
}

function normalizedRecordId(id: string) {
  const asNumber = Number(id);
  return Number.isFinite(asNumber) && String(asNumber) === String(id).trim() ? asNumber : id;
}

export async function adminFetchRecords(table: AdminTableName): Promise<RawRecord[]> {
  const config = getNocoConfig();
  const maxRows = getTableLimit(table);
  const pageSize = Math.min(getTablePageSize(table), maxRows);
  const rows: RawRecord[] = [];
  const seen = new Set<string>();
  const maxPages = Math.max(1, Math.ceil(maxRows / pageSize) + 1);

  for (let page = 1; page <= maxPages && rows.length < maxRows; page += 1) {
    const payload = await request(getPageUrl(table, page, pageSize), { method: "GET", headers: headers() });
    const pageRows = extractRecords(payload);
    let newRows = 0;
    for (const row of pageRows) {
      const key = dedupeKey(table, row);
      if (!seen.has(key)) {
        seen.add(key);
        rows.push(row);
        newRows += 1;
      }
      if (rows.length >= maxRows) break;
    }
    if (pageRows.length === 0 || newRows === 0 || isLastPage(payload, pageRows, pageSize)) break;
    if (config.requestDelayMs > 0) await wait(config.requestDelayMs);
  }

  return rows;
}

export async function adminCreateRecord(table: AdminTableName, data: RawRecord) {
  const fields = cleanFields(table, data);
  const endpoint = baseRecordsUrl(table);
  const h = headers();

  const variants = isV3Table(table)
    ? [
        { label: "NocoDB v3 array fields", url: endpoint, init: { method: "POST", headers: h, body: JSON.stringify([{ fields }]) } },
        { label: "NocoDB v3 records wrapper", url: endpoint, init: { method: "POST", headers: h, body: JSON.stringify({ records: [{ fields }] }) } },
      ]
    : [
        { label: "legacy raw fields", url: endpoint, init: { method: "POST", headers: h, body: JSON.stringify(fields) } },
        { label: "array fields", url: endpoint, init: { method: "POST", headers: h, body: JSON.stringify([{ fields }]) } },
      ];

  const result = await requestWithFallback(variants);
  notifyStreetFoodDataChanged();
  return result;
}

export async function adminUpdateRecord(table: AdminTableName, record: RawRecord, data: RawRecord) {
  const id = getRecordId(record);
  if (!id) throw new Error("Record ID tidak ditemukan. Pastikan record berasal dari endpoint NocoDB, bukan data kosong/manual.");

  const fields = cleanFields(table, data);
  const endpoint = baseRecordsUrl(table);
  const h = headers();
  const ncId = normalizedRecordId(id);
  const recordUrl = `${endpoint}/${encodeURIComponent(id)}`;

  const variants = isV3Table(table)
    ? [
        { label: "NocoDB v3 array id+fields", url: endpoint, init: { method: "PATCH", headers: h, body: JSON.stringify([{ id: ncId, fields }]) } },
        { label: "NocoDB v3 records wrapper", url: endpoint, init: { method: "PATCH", headers: h, body: JSON.stringify({ records: [{ id: ncId, fields }] }) } },
        { label: "NocoDB v3 object id+fields", url: endpoint, init: { method: "PATCH", headers: h, body: JSON.stringify({ id: ncId, fields }) } },
      ]
    : [
        { label: "legacy path patch", url: recordUrl, init: { method: "PATCH", headers: h, body: JSON.stringify(fields) } },
        { label: "array id+fields", url: endpoint, init: { method: "PATCH", headers: h, body: JSON.stringify([{ id: ncId, fields }]) } },
      ];

  const result = await requestWithFallback(variants);
  notifyStreetFoodDataChanged();
  return result;
}

export async function adminDeleteRecord(table: AdminTableName, record: RawRecord) {
  const id = getRecordId(record);
  if (!id) throw new Error("Record ID tidak ditemukan. Pastikan record berasal dari endpoint NocoDB, bukan data kosong/manual.");

  const endpoint = baseRecordsUrl(table);
  const h = headers();
  const ncId = normalizedRecordId(id);
  const recordUrl = `${endpoint}/${encodeURIComponent(id)}`;

  const variants = isV3Table(table)
    ? [
        { label: "NocoDB v3 array id", url: endpoint, init: { method: "DELETE", headers: h, body: JSON.stringify([{ id: ncId }]) } },
        { label: "NocoDB v3 records wrapper", url: endpoint, init: { method: "DELETE", headers: h, body: JSON.stringify({ records: [{ id: ncId }] }) } },
        { label: "NocoDB v3 object id", url: endpoint, init: { method: "DELETE", headers: h, body: JSON.stringify({ id: ncId }) } },
      ]
    : [
        { label: "legacy path delete", url: recordUrl, init: { method: "DELETE", headers: h } },
        { label: "array id", url: endpoint, init: { method: "DELETE", headers: h, body: JSON.stringify([{ id: ncId }]) } },
      ];

  const result = await requestWithFallback(variants);
  notifyStreetFoodDataChanged();
  return result;
}
