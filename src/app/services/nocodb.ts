import { getDirectTableUrl, getNocoConfig, getTableIdentifier, getTableLimit, getTablePageSize } from "../config/nocodb";
import { localExportSeed } from "../data/localExportSeed";
import type { NocoTableKey, RawRecord, StreetFoodBundle } from "../types/streetfood";
import { flattenNocoRecord, getRecordId, pickValue, asString } from "../utils/record";
import { dummyBundle, normalizeNocoBundle } from "./normalizers";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cleanUrl(url: string) {
  const parsed = new URL(url, window.location.origin);
  // URL dari API Snippets kadang membawa pageSize/viewId. Kita reset pageSize/page/offset/limit supaya sistem pagination stabil.
  parsed.searchParams.delete("page");
  parsed.searchParams.delete("offset");
  parsed.searchParams.delete("limit");
  parsed.searchParams.delete("pageSize");
  return parsed;
}

function baseRecordsUrl(table: NocoTableKey) {
  const config = getNocoConfig();
  const directUrl = getDirectTableUrl(table);
  const tableIdentifier = encodeURIComponent(getTableIdentifier(table));

  if (directUrl) return cleanUrl(directUrl);
  if (!config.baseUrl) throw new Error(`VITE_NOCODB_URL_${table} belum diisi`);

  switch (config.apiMode) {
    case "direct":
      throw new Error(`Mode direct aktif, tapi VITE_NOCODB_URL_${table} belum diisi`);
    case "v2":
      return cleanUrl(`${config.baseUrl}/api/v2/tables/${tableIdentifier}/records`);
    case "v2-base":
      if (!config.baseId) throw new Error("VITE_NOCODB_BASE_ID wajib diisi untuk mode v2-base");
      return cleanUrl(`${config.baseUrl}/api/v2/bases/${encodeURIComponent(config.baseId)}/tables/${tableIdentifier}/records`);
    case "v3":
      if (!config.baseId) throw new Error("VITE_NOCODB_BASE_ID wajib diisi untuk mode v3");
      return cleanUrl(`${config.baseUrl}/api/v3/data/${encodeURIComponent(config.baseId)}/${tableIdentifier}/records`);
    case "v1":
    default:
      if (!config.projectName) throw new Error("VITE_NOCODB_PROJECT_NAME wajib diisi untuk mode v1");
      return cleanUrl(`${config.baseUrl}/api/v1/db/data/v1/${encodeURIComponent(config.projectName)}/${tableIdentifier}`);
  }
}

function pageUrl(table: NocoTableKey, page: number, pageSize: number) {
  const url = baseRecordsUrl(table);
  const config = getNocoConfig();

  if (config.apiMode === "v1" || config.apiMode === "v2" || config.apiMode === "v2-base") {
    url.searchParams.set("limit", String(pageSize));
    url.searchParams.set("offset", String((page - 1) * pageSize));
  } else {
    // NocoDB cloud v3 data API dari API Snippets memakai pageSize.
    // page dipakai untuk mengambil halaman berikutnya.
    url.searchParams.set("pageSize", String(pageSize));
    url.searchParams.set("page", String(page));
  }

  return url.toString();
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

function businessDedupeKey(table: NocoTableKey, row: RawRecord) {
  const business = asString(pickValue(row, [
    "id_umkm", "id_menu", "id_rasa", "id_jenis", "id_daerah", "id_mitra", "id_pembayaran", "id_hari", "id_jam", "id_detail", "id_bahan", "id_menu_bahan", "id_umkm_pembayaran", "id_umkm_mitra",
  ]));
  const recordId = getRecordId(row);
  return `${table}:${business || recordId || JSON.stringify(row).slice(0, 80)}`;
}

function mergeSeedWithApi(table: NocoTableKey, seedRows: RawRecord[], apiRows: RawRecord[]) {
  if (seedRows.length === 0) return apiRows;
  if (apiRows.length === 0) return seedRows;

  // Seed dimasukkan dulu, lalu API menimpa record dengan business id yang sama.
  // Hasilnya: demo tetap lengkap, tapi perubahan terbaru di NocoDB tetap menang.
  const map = new Map<string, RawRecord>();
  seedRows.forEach((row) => map.set(businessDedupeKey(table, row), row));
  apiRows.forEach((row) => map.set(businessDedupeKey(table, row), row));
  return Array.from(map.values());
}

export function hasDirectTableUrl(table: NocoTableKey) {
  return Boolean(getDirectTableUrl(table));
}

const tableCache = new Map<NocoTableKey, Promise<RawRecord[]>>();
let bundleCache: Promise<StreetFoodBundle> | null = null;

export function clearStreetFoodDataCache() {
  tableCache.clear();
  bundleCache = null;
}

export async function fetchTable(table: NocoTableKey): Promise<RawRecord[]> {
  const cached = tableCache.get(table);
  if (cached) return cached;

  const promise = (async () => {
    const config = getNocoConfig();
    const maxRows = getTableLimit(table);
    const pageSize = Math.min(getTablePageSize(table), maxRows);
    const headers: Record<string, string> = { Accept: "application/json" };
    if (config.token) {
      headers["xc-token"] = config.token;
      headers.Authorization = `Bearer ${config.token}`;
    }

    const allRows: RawRecord[] = [];
    const seen = new Set<string>();
    const maxPages = Math.max(1, Math.ceil(maxRows / pageSize) + 1);

    for (let page = 1; page <= maxPages && allRows.length < maxRows; page += 1) {
      const response = await fetch(pageUrl(table, page, pageSize), { headers });
      if (!response.ok) {
        const text = await response.text().catch(() => "");
        throw new Error(`${table} gagal diambil (${response.status}). ${text}`);
      }

      const payload = await response.json();
      const rows = extractRecords(payload);
      let newRows = 0;

      for (const row of rows) {
        const key = dedupeKey(table, row);
        if (!seen.has(key)) {
          seen.add(key);
          allRows.push(row);
          newRows += 1;
        }
        if (allRows.length >= maxRows) break;
      }

      // Kalau page berikutnya mengulang data yang sama, stop agar tidak muter terus.
      if (rows.length === 0 || newRows === 0 || isLastPage(payload, rows, pageSize)) break;
      if (config.requestDelayMs > 0) await wait(config.requestDelayMs);
    }

    return allRows;
  })();

  tableCache.set(table, promise);
  promise.catch(() => tableCache.delete(table));
  return promise;
}

function seedFor(table: NocoTableKey) {
  const config = getNocoConfig();
  if (!config.localSeedFallback) return [] as RawRecord[];
  return (localExportSeed[table] || []).slice(0, getTableLimit(table)).map((item) => flattenNocoRecord(item));
}

type FetchSource = "api" | "seed" | "empty" | "mixed";

async function fetchOrSeed(table: NocoTableKey, options: { required?: boolean; preferSeedWhenNoUrl?: boolean } = {}): Promise<{ rows: RawRecord[]; source: FetchSource }> {
  const config = getNocoConfig();
  const hasUrl = hasDirectTableUrl(table);
  const seed = seedFor(table);

  if (!hasUrl && options.preferSeedWhenNoUrl !== false) return { rows: seed, source: "seed" };

  try {
    const apiRows = await fetchTable(table);
    if (config.mergeLocalExportWithApi && seed.length > 0) {
      const merged = mergeSeedWithApi(table, seed, apiRows);
      return { rows: merged, source: merged.length > apiRows.length ? "mixed" : "api" };
    }
    return { rows: apiRows, source: "api" };
  } catch (error) {
    if (seed.length > 0) {
      console.warn(`[NocoDB] ${table} gagal diambil, pakai local export seed:`, error);
      return { rows: seed, source: "seed" };
    }
    if (options.required) throw error;
    console.warn(`[NocoDB] ${table} fallback kosong:`, error);
    return { rows: [] as RawRecord[], source: "empty" };
  }
}

async function fetchSequential(tables: NocoTableKey[]) {
  const config = getNocoConfig();
  const result = new Map<NocoTableKey, { rows: RawRecord[]; source: FetchSource }>();
  for (const table of tables) {
    const data = await fetchOrSeed(table);
    result.set(table, data);
    if (hasDirectTableUrl(table) && config.requestDelayMs > 0) await wait(config.requestDelayMs);
  }
  return result;
}

export async function fetchStreetFoodBundle(options: { forceRefresh?: boolean } = {}): Promise<StreetFoodBundle> {
  const config = getNocoConfig();
  if (!config.enabled) return dummyBundle("NocoDB belum diaktifkan. Frontend memakai data dummy agar tidak blank.");
  if (options.forceRefresh) clearStreetFoodDataCache();
  if (bundleCache) return bundleCache;

  bundleCache = (async () => {
    try {
      const main = await fetchSequential(["UMKM", "MENU"]);
      const optionalTables: NocoTableKey[] = [
        "KATEGORI_RASA",
        "JENIS_MAKANAN",
        "METODE_PEMBAYARAN",
        "DAERAH",
        "HARI",
        "JAM_OPERASIONAL",
        "DETAIL_OPERASIONAL",
        "MITRA",
        "UMKM_MITRA",
        "UMKM_PEMBAYARAN",
      ];

      const optional = config.fetchOptionalFromApi
        ? await fetchSequential(optionalTables)
        : new Map(optionalTables.map((table): [NocoTableKey, { rows: RawRecord[]; source: FetchSource }] => [table, { rows: seedFor(table), source: "seed" }]));

      const sourceList = [...main.values(), ...optional.values()].map((item) => item.source);
      const usedMixed = sourceList.includes("mixed");
      const usedSeed = usedMixed || sourceList.includes("seed");
      const usedApi = usedMixed || sourceList.includes("api");

      const umkm = main.get("UMKM")?.rows || [];
      const menu = main.get("MENU")?.rows || [];
      if (umkm.length === 0) {
        return dummyBundle("NocoDB aktif, tapi tabel UMKM kosong / belum kebaca. Data dummy dipakai sementara.");
      }

      const bundle = normalizeNocoBundle({
        umkm,
        menu,
        kategoriRasa: optional.get("KATEGORI_RASA")?.rows || [],
        jenisMakanan: optional.get("JENIS_MAKANAN")?.rows || [],
        metodePembayaran: optional.get("METODE_PEMBAYARAN")?.rows || [],
        daerah: optional.get("DAERAH")?.rows || [],
        hari: optional.get("HARI")?.rows || [],
        jamOperasional: optional.get("JAM_OPERASIONAL")?.rows || [],
        detailOperasional: optional.get("DETAIL_OPERASIONAL")?.rows || [],
        mitra: optional.get("MITRA")?.rows || [],
        umkmMitra: optional.get("UMKM_MITRA")?.rows || [],
        umkmPembayaran: optional.get("UMKM_PEMBAYARAN")?.rows || [],
      });

      return {
        ...bundle,
        source: usedApi && usedSeed ? "mixed" : usedApi ? "nocodb" : "dummy",
        message: usedMixed
          ? "Data live NocoDB digabung dengan JSON backup lokal supaya semua menu aman tampil saat API hanya mengembalikan sebagian data."
          : usedSeed
            ? "Tabel utama dari NocoDB. Tabel relasi/master memakai JSON backup supaya demo tetap aman."
            : undefined,
      };
    } catch (error) {
      bundleCache = null;
      return dummyBundle(error instanceof Error ? error.message : "NocoDB gagal dimuat. Data dummy dipakai sementara.");
    }
  })();

  return bundleCache;
}
