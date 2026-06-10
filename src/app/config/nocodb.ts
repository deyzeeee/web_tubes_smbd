import type { NocoTableKey } from "../types/streetfood";

const env = import.meta.env as Record<string, string | undefined>;

export type NocoApiMode = "v1" | "v2" | "v2-base" | "v3" | "direct";

export const nocoTableDefaults: Record<NocoTableKey, string> = {
  UMKM: "UMKM",
  MITRA: "MITRA",
  MENU: "MENU",
  KATEGORI_RASA: "kategori_rasa",
  METODE_PEMBAYARAN: "Metode Pembayaran",
  DAERAH: "namadaerah",
  JENIS_MAKANAN: "Jenis Makanan",
  UMKM_MITRA: "mitra umkm",
  BAHAN_BAKU: "Bahan Baku",
  MENU_BAHAN: "Menu_Bahan",
  UMKM_PEMBAYARAN: "UMKM_Pembayaran",
  HARI: "Hari",
  JAM_OPERASIONAL: "Jam_Operasional",
  DETAIL_OPERASIONAL: "Detail Operasional",
};

export const nocoEnvKeys: Record<NocoTableKey, string> = {
  UMKM: "VITE_NOCODB_TABLE_UMKM",
  MITRA: "VITE_NOCODB_TABLE_MITRA",
  MENU: "VITE_NOCODB_TABLE_MENU",
  KATEGORI_RASA: "VITE_NOCODB_TABLE_KATEGORI_RASA",
  METODE_PEMBAYARAN: "VITE_NOCODB_TABLE_METODE_PEMBAYARAN",
  DAERAH: "VITE_NOCODB_TABLE_DAERAH",
  JENIS_MAKANAN: "VITE_NOCODB_TABLE_JENIS_MAKANAN",
  UMKM_MITRA: "VITE_NOCODB_TABLE_UMKM_MITRA",
  BAHAN_BAKU: "VITE_NOCODB_TABLE_BAHAN_BAKU",
  MENU_BAHAN: "VITE_NOCODB_TABLE_MENU_BAHAN",
  UMKM_PEMBAYARAN: "VITE_NOCODB_TABLE_UMKM_PEMBAYARAN",
  HARI: "VITE_NOCODB_TABLE_HARI",
  JAM_OPERASIONAL: "VITE_NOCODB_TABLE_JAM_OPERASIONAL",
  DETAIL_OPERASIONAL: "VITE_NOCODB_TABLE_DETAIL_OPERASIONAL",
};

const defaultTableLimits: Partial<Record<NocoTableKey, number>> = {
  // Maksimum total data yang boleh diambil dari seluruh page.
  // Data tetap diambil per page kecil agar lebih aman dari 429.
  MENU: 500,
  MENU_BAHAN: 1000,
  DETAIL_OPERASIONAL: 500,
  UMKM_PEMBAYARAN: 300,
  UMKM_MITRA: 300,
};

function numeric(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function getNocoConfig() {
  const pageSize = clamp(numeric(env.VITE_NOCODB_PAGE_SIZE, 100), 10, 100);
  return {
    enabled: env.VITE_USE_NOCODB === "true",
    baseUrl: (env.VITE_NOCODB_BASE_URL || "").replace(/\/$/, ""),
    token: env.VITE_NOCODB_TOKEN || "",
    apiMode: (env.VITE_NOCODB_API_MODE || "direct") as NocoApiMode,
    projectName: env.VITE_NOCODB_PROJECT_NAME || env.VITE_NOCODB_BASE_NAME || "",
    workspaceId: env.VITE_NOCODB_WORKSPACE_ID || "",
    baseId: env.VITE_NOCODB_BASE_ID || "",
    limit: numeric(env.VITE_NOCODB_LIMIT, 100),
    pageSize,
    requestDelayMs: numeric(env.VITE_NOCODB_REQUEST_DELAY_MS, 200),
    localSeedFallback: env.VITE_USE_LOCAL_EXPORT_FALLBACK !== "false",
    fetchOptionalFromApi: env.VITE_NOCODB_FETCH_OPTIONAL_FROM_API === "true",
    mergeLocalExportWithApi: env.VITE_NOCODB_MERGE_LOCAL_EXPORT_WITH_API !== "false",
  };
}

export function getTableLimit(table: NocoTableKey) {
  const specific = env[`VITE_NOCODB_LIMIT_${table}`] || env[`VITE_NOCODB_${table}_LIMIT`];
  if (specific && Number.isFinite(Number(specific)) && Number(specific) > 0) return Number(specific);
  return defaultTableLimits[table] || getNocoConfig().limit;
}

export function getTablePageSize(table: NocoTableKey) {
  const specific = env[`VITE_NOCODB_PAGE_SIZE_${table}`] || env[`VITE_NOCODB_${table}_PAGE_SIZE`];
  const parsed = specific ? Number(specific) : getNocoConfig().pageSize;
  return clamp(Number.isFinite(parsed) && parsed > 0 ? parsed : getNocoConfig().pageSize, 10, 100);
}

export function getTableIdentifier(table: NocoTableKey) {
  return env[nocoEnvKeys[table]] || nocoTableDefaults[table];
}

export function getDirectTableUrl(table: NocoTableKey) {
  return env[`VITE_NOCODB_URL_${table}`] || env[`VITE_NOCODB_${table}_URL`];
}
