import type { RawRecord } from "../types/streetfood";

function isPlainObject(value: unknown): value is RawRecord {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function normalizeKey(key: string) {
  return key.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * NocoDB API v3 sering mengembalikan bentuk:
 * { id: 1, fields: { nama_umkm: "..." } }
 *
 * Frontend butuh bentuk rata:
 * { ncRecordId: 1, nama_umkm: "..." }
 *
 * Fungsi ini juga menjaga id asli NocoDB di ncRecordId supaya tombol edit/delete admin tetap aman.
 */
export function flattenNocoRecord(record: RawRecord): RawRecord {
  const fieldsCandidate = record.fields ?? record.Fields ?? record.FIELDS;
  if (!isPlainObject(fieldsCandidate)) return record;

  const rootId = record.ncRecordId ?? record.Id ?? record.ID ?? record.id ?? record.recordId ?? record["Record ID"];
  const clean: RawRecord = { ...fieldsCandidate };

  if (rootId !== undefined && rootId !== null && rootId !== "") {
    clean.ncRecordId = rootId;
    if (clean.Id === undefined && clean.ID === undefined && clean.id === undefined) clean.Id = rootId;
  }

  return clean;
}

export function pickValue(record: RawRecord | undefined, keys: string[]) {
  if (!record) return undefined;
  const flat = flattenNocoRecord(record);

  for (const key of keys) {
    if (flat[key] !== undefined && flat[key] !== null && flat[key] !== "") return flat[key];
  }

  const normalized = new Map(
    Object.entries(flat).map(([key, value]) => [normalizeKey(key), value]),
  );

  for (const key of keys) {
    const value = normalized.get(normalizeKey(key));
    if (value !== undefined && value !== null && value !== "") return value;
  }

  return undefined;
}

export function asString(value: unknown, fallback = "") {
  if (value === undefined || value === null) return fallback;
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) {
    return value.map((item) => asString(item)).filter(Boolean).join(", ");
  }
  if (typeof value === "object") {
    const record = flattenNocoRecord(value as RawRecord);
    return asString(
      pickValue(record, [
        "Title", "title", "Nama", "nama", "Name", "name", "value", "display_value",
        "nama_umkm", "nama_menu", "kategori_rasa", "Jenis Makanan", "namadaerah", "Metode Pembayaran",
      ]),
      fallback,
    );
  }
  return fallback;
}

export function asNumber(value: unknown, fallback = 0) {
  if (typeof value === "number") return Number.isFinite(value) ? value : fallback;
  if (typeof value === "string") {
    const normalized = value.replace(/[^0-9,.-]/g, "").replace(",", ".");
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
}

export function asBoolean(value: unknown, fallback = false) {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value > 0;
  if (typeof value === "string") {
    const lower = value.toLowerCase().trim();
    if (["true", "ya", "yes", "1", "buka", "open", "aktif", "tersedia", "halal"].includes(lower)) return true;
    if (["false", "tidak", "no", "0", "tutup", "closed", "non halal", "habis"].includes(lower)) return false;
  }
  return fallback;
}

export function getRecordId(record: RawRecord | undefined, fallback = "") {
  return asString(pickValue(record, ["ncRecordId", "Id", "ID", "id", "Record ID", "record_id", "_id"]), fallback);
}

export function getBusinessId(record: RawRecord | undefined, keys: string[], fallback = "") {
  return asString(pickValue(record, keys), fallback);
}

export function firstAttachmentUrl(value: unknown) {
  if (!value) return "";
  if (typeof value === "string") return value;

  const tryObject = (item: unknown): string => {
    if (!item || typeof item !== "object") return "";
    const obj = flattenNocoRecord(item as RawRecord);
    return asString(
      pickValue(obj, ["url", "signedUrl", "path", "thumbnail", "downloadUrl", "src"]),
    );
  };

  if (Array.isArray(value)) {
    for (const item of value) {
      const url = tryObject(item);
      if (url) return url;
    }
  }

  return tryObject(value);
}

export function extractRelationIds(value: unknown): string[] {
  if (value === undefined || value === null) return [];
  if (typeof value === "string" || typeof value === "number") return [String(value)];
  if (Array.isArray(value)) return value.flatMap(extractRelationIds);
  if (typeof value === "object") {
    const obj = flattenNocoRecord(value as RawRecord);
    const candidates = [
      getRecordId(obj),
      asString(pickValue(obj, ["id_umkm", "id_menu", "id_rasa", "id_jenis", "id_daerah", "id_mitra", "Id", "ID", "id"])),
      asString(obj),
    ];
    return candidates.filter(Boolean);
  }
  return [];
}

export function relationMatches(value: unknown, targetId: string) {
  if (!targetId) return false;
  return extractRelationIds(value).some((id) => id === targetId);
}

export function unique(values: string[]) {
  return Array.from(new Set(values.map((value) => value.trim()).filter(Boolean)));
}
