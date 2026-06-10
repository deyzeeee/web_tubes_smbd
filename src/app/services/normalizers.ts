import { umkmData } from "../data";
import type { RawRecord, StreetFoodBundle, StreetFoodMenu, StreetFoodUMKM } from "../types/streetfood";
import { asBoolean, asNumber, asString, firstAttachmentUrl, getBusinessId, getRecordId, pickValue, relationMatches, unique } from "../utils/record";

const fallbackImages = [
  "/images/hero-gelap-nyawang.jpg",
  "/images/menu/nasi.svg",
  "/images/menu/mie.svg",
  "/images/menu/gorengan.svg",
];

function localMenuImage(name: string, foodType = "", tasteCategory = "") {
  const text = `${name} ${foodType} ${tasteCategory}`.toLowerCase();
  if (/teh|es |kopi|jus|minum|susu|jeruk|lemon|matcha|coklat|thai tea|boba/.test(text)) return "/images/menu/minuman.svg";
  if (/mie|bakmi|indomie|kwetiau|bihun|ramen|spaghetti|pasta/.test(text)) return "/images/menu/mie.svg";
  if (/ayam|chicken|geprek|katsu|fried chicken|sayap/.test(text)) return "/images/menu/ayam.svg";
  if (/nasi|rice|uduk|kuning|goreng/.test(text) && !/mie|bakmi/.test(text)) return "/images/menu/nasi.svg";
  if (/goreng|risol|bakwan|cireng|gehu|bala|pisang|kulit|kroket/.test(text)) return "/images/menu/gorengan.svg";
  if (/sate|bakar|panggang|grill|roast/.test(text)) return "/images/menu/sate.svg";
  if (/seblak|mercon|pedas|baso aci|cilok/.test(text)) return "/images/menu/seblak.svg";
  if (/telur|egg|omelet|omlet/.test(text)) return "/images/menu/telur.svg";
  if (/tahu|tempe|tofu/.test(text)) return "/images/menu/tahu_tempe.svg";
  if (/ikan|udang|cumi|seafood|laut/.test(text)) return "/images/menu/seafood.svg";
  if (/kue|cake|roti|dessert|manis|puding|pancake/.test(text)) return "/images/menu/dessert.svg";
  return "/images/menu/default.svg";
}

const placeholderCategory = "Belum diisi";

const rasaLabelKeys = ["nama_rasa", "kategori_rasa", "Kategori Rasa", "rasa", "Nama", "nama", "Title", "title"];
const jenisLabelKeys = ["nama_jenis", "Jenis Makanan", "jenis_makanan", "jenis", "Nama", "nama", "Title", "title"];
const daerahLabelKeys = ["nama_daerah", "namadaerah", "Nama Daerah", "daerah", "nama", "Nama", "Title", "title"];
const pembayaranLabelKeys = ["nama_pembayaran", "Metode Pembayaran", "metode_pembayaran", "Pembayaran", "nama", "Nama", "Title", "title"];
const mitraLabelKeys = ["nama_mitra", "MITRA", "Mitra", "mitra", "Nama Mitra", "nama", "Nama", "Title", "title"];
const hariLabelKeys = ["nama_hari", "Hari", "hari", "Nama Hari", "nama", "Nama", "Title", "title"];

function formatPrice(value: unknown) {
  const number = asNumber(value, NaN);
  if (Number.isFinite(number) && number > 0) {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(number);
  }
  return asString(value, "Rp -");
}

function compactTime(value: unknown) {
  const text = asString(value);
  if (!text) return "";
  return text.replace(/:00$/, "").replace(/:00$/, "");
}

function idsFromValue(value: unknown) {
  return (Array.isArray(value) ? value : [value])
    .flatMap((item) => {
      if (item === undefined || item === null || item === "") return [];
      if (typeof item === "number" || typeof item === "string") return String(item).split(",").map((part) => part.trim()).filter(Boolean);
      if (typeof item === "object") {
        const record = item as RawRecord;
        return [
          getRecordId(record),
          asString(pickValue(record, ["id_umkm", "id_menu", "id_rasa", "id_jenis", "id_daerah", "id_mitra", "id_pembayaran", "id_hari", "id_jam", "Id", "ID", "id"])),
        ].filter(Boolean);
      }
      return [];
    })
    .filter(Boolean);
}

function findLinkedText(records: RawRecord[], relationValue: unknown, labelKeys: string[], idKeys: string[]) {
  const ids = new Set(idsFromValue(relationValue));
  if (ids.size === 0 && relationValue) return asString(relationValue);

  const matched = records.find((record) => {
    const candidateIds = [getRecordId(record), asString(pickValue(record, idKeys))].filter(Boolean);
    return candidateIds.some((id) => ids.has(id));
  });

  return asString(pickValue(matched, labelKeys));
}

function findRelationRows(rows: RawRecord[], umkmId: string, possibleKeys: string[]) {
  return rows.filter((row) => possibleKeys.some((key) => relationMatches(row[key], umkmId) || asString(row[key]) === umkmId));
}

function normalizeCategory(value: string) {
  const clean = value.trim();
  if (!clean) return "";
  if (["kuliner", "makanan", "food"].includes(clean.toLowerCase())) return "";
  return clean;
}

function normalizeMenu(row: RawRecord, index: number, kategoriRasa: RawRecord[] = [], jenisMakanan: RawRecord[] = []): StreetFoodMenu {
  const id = getBusinessId(row, ["id_menu", "ID Menu", "menu_id"], getRecordId(row, `menu-${index + 1}`));
  const name = asString(
    pickValue(row, ["nama_menu", "Nama Menu", "Menu", "menu", "Nama", "nama", "name", "Title", "title"]),
    `Menu ${index + 1}`,
  ).trim();
  const priceRaw = pickValue(row, ["harga", "Harga", "price", "Price", "harga_menu"]);
  const priceNumber = asNumber(priceRaw, NaN);
  const rasaRaw = pickValue(row, ["id_rasa", "ID Rasa", "kategori_rasa", "Kategori Rasa", "rasa", "Rasa"]);
  const jenisRaw = pickValue(row, ["id_jenis", "ID Jenis", "Jenis Makanan", "jenis_makanan", "jenis", "Jenis"]);
  const image = firstAttachmentUrl(pickValue(row, ["foto_menu_url", "foto_menu", "Foto Menu", "foto", "Foto", "gambar", "Gambar", "image", "Image"]));
  const bestSellerText = asString(pickValue(row, ["best_seller", "Best Seller", "bestSeller", "unggulan"])).toLowerCase();

  const tasteCategory =
    findLinkedText(kategoriRasa, rasaRaw, rasaLabelKeys, ["id_rasa", "ID Rasa", "Id", "ID", "id"]) ||
    asString(rasaRaw);

  const foodType =
    findLinkedText(jenisMakanan, jenisRaw, jenisLabelKeys, ["id_jenis", "ID Jenis", "Id", "ID", "id"]) ||
    asString(jenisRaw);

  return {
    id,
    umkmId: asString(pickValue(row, ["id_umkm", "ID UMKM", "umkm_id", "UMKM", "umkm", "nama_umkm"])),
    name,
    price: priceRaw ? formatPrice(priceRaw) : undefined,
    priceNumber: Number.isFinite(priceNumber) ? priceNumber : undefined,
    tasteCategory: normalizeCategory(tasteCategory),
    foodType,
    image: image || localMenuImage(name, foodType, tasteCategory),
    isBestSeller: ["ya", "yes", "true", "1", "best", "bestseller"].includes(bestSellerText),
    raw: row,
  };
}

function mostCommon(values: string[]) {
  const counter = new Map<string, number>();
  values.map(normalizeCategory).filter(Boolean).forEach((value) => counter.set(value, (counter.get(value) || 0) + 1));
  return Array.from(counter.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] || "";
}

function priceRangeFromMenus(menus: StreetFoodMenu[]) {
  const prices = menus
    .map((menu) => menu.priceNumber ?? asNumber(pickValue(menu.raw, ["harga", "Harga", "price", "Price"]), NaN))
    .filter((value) => Number.isFinite(value) && value > 0)
    .sort((a, b) => a - b);

  if (prices.length === 0) return "Rp -";

  const min = prices[0];
  const max = prices[prices.length - 1];
  if (min === max) return formatPrice(min);
  return `${formatPrice(min)} – ${formatPrice(max)}`;
}

function operationTextForUmkm(umkmId: string, detailRows: RawRecord[], hari: RawRecord[], jam: RawRecord[]) {
  const rows = findRelationRows(detailRows, umkmId, ["id_umkm", "ID UMKM", "UMKM", "umkm"]);
  const texts = unique(rows.map((detail) => {
    const day = findLinkedText(hari, pickValue(detail, ["id_hari", "ID Hari", "Hari", "hari"]), hariLabelKeys, ["id_hari", "ID Hari", "Id", "ID", "id"]);
    const jamId = pickValue(detail, ["id_jam", "ID Jam", "Jam_Operasional", "jam_operasional", "jam"]);
    const jamRow = jam.find((item) => idsFromValue(jamId).some((id) => id === getRecordId(item) || id === asString(pickValue(item, ["id_jam", "ID Jam", "Id", "ID", "id"]))));
    const open = compactTime(pickValue(jamRow, ["jam_buka", "Jam Buka", "buka"]));
    const close = compactTime(pickValue(jamRow, ["jam_tutup", "Jam Tutup", "tutup"]));
    const clock = [open, close].filter(Boolean).join(" - ");
    return [day, clock].filter(Boolean).join(" ");
  }));

  if (texts.length === 0) return "Lihat di NocoDB";
  if (texts.length >= 6) {
    const clockOnly = mostCommon(texts.map((text) => text.replace(/^(Senin|Selasa|Rabu|Kamis|Jumat|Sabtu|Minggu)\s*/i, "")));
    return clockOnly ? `Setiap hari, ${clockOnly}` : "Setiap hari";
  }
  return texts.slice(0, 3).join(", ") + (texts.length > 3 ? " + lainnya" : "");
}

export function normalizeNocoBundle(raw: {
  umkm?: RawRecord[];
  mitra?: RawRecord[];
  menu?: RawRecord[];
  kategoriRasa?: RawRecord[];
  metodePembayaran?: RawRecord[];
  daerah?: RawRecord[];
  jenisMakanan?: RawRecord[];
  umkmMitra?: RawRecord[];
  umkmPembayaran?: RawRecord[];
  hari?: RawRecord[];
  jamOperasional?: RawRecord[];
  detailOperasional?: RawRecord[];
}): StreetFoodBundle {
  const menus = (raw.menu || []).map((row, index) => normalizeMenu(row, index, raw.kategoriRasa || [], raw.jenisMakanan || []));
  const umkmRows = raw.umkm || [];

  const umkm = umkmRows
    .filter((row) => asString(pickValue(row, ["nama_umkm", "Nama UMKM", "nama", "Nama", "name", "Name", "Title", "title"])) || asString(pickValue(row, ["id_umkm"])))
    .map((row, index): StreetFoodUMKM => {
      const id = getBusinessId(row, ["id_umkm", "ID UMKM", "umkm_id"], getRecordId(row, `umkm-${index + 1}`));
      const name = asString(pickValue(row, ["nama_umkm", "Nama UMKM", "nama", "Nama", "name", "Name", "Title", "title"]), `UMKM ${index + 1}`).trim();

      const menuIdsFromRelation = new Set(idsFromValue(pickValue(row, ["MENUs", "menus", "Menu", "MENU"])));
      const menuList = menus.filter((menu) => {
        const byUmkmId = menu.umkmId && (menu.umkmId === id || menu.umkmId === getRecordId(row));
        const byMenuRelation = menuIdsFromRelation.size > 0 && menuIdsFromRelation.has(menu.id);
        const byName = menu.umkmId && menu.umkmId.toLowerCase() === name.toLowerCase();
        return byUmkmId || byMenuRelation || byName || relationMatches(menu.raw?.UMKM, id) || relationMatches(menu.raw?.umkm, id);
      });

      const paymentRows = findRelationRows(raw.umkmPembayaran || [], id, ["id_umkm", "ID UMKM", "UMKM", "umkm", "umkm_id"]);
      const partnerRows = findRelationRows(raw.umkmMitra || [], id, ["id_umkm", "ID UMKM", "UMKM", "umkm", "umkm_id"]);

      const category =
        mostCommon(menuList.map((menu) => menu.tasteCategory || "")) ||
        findLinkedText(raw.kategoriRasa || [], pickValue(row, ["id_rasa", "ID Rasa", "kategori_rasa", "Kategori Rasa", "rasa"]), rasaLabelKeys, ["id_rasa", "ID Rasa", "Id", "ID", "id"]) ||
        placeholderCategory;

      const jenisMakanan =
        mostCommon(menuList.map((menu) => menu.foodType || "")) ||
        findLinkedText(raw.jenisMakanan || [], pickValue(row, ["id_jenis", "ID Jenis", "Jenis Makanan", "jenis_makanan", "jenis"]), jenisLabelKeys, ["id_jenis", "ID Jenis", "Id", "ID", "id"]) ||
        asString(pickValue(row, ["Jenis Makanan", "jenis_makanan", "jenis", "tipe"]), "");

      const area =
        findLinkedText(raw.daerah || [], pickValue(row, ["id_daerah", "ID Daerah", "daerah_id", "namadaerah", "Daerah"]), daerahLabelKeys, ["id_daerah", "ID Daerah", "Id", "ID", "id"]) ||
        asString(pickValue(row, ["nama_daerah", "namadaerah", "Nama Daerah", "daerah", "Daerah", "alamat", "lokasi"]), "");

      const payment = unique([
        ...asString(pickValue(row, ["metode_pembayaran", "Metode Pembayaran", "payment", "Pembayaran"])).split(","),
        ...paymentRows.map((paymentRow) =>
          findLinkedText(raw.metodePembayaran || [], pickValue(paymentRow, ["id_pembayaran", "ID Pembayaran", "Metode Pembayaran", "metode_pembayaran"]), pembayaranLabelKeys, ["id_pembayaran", "ID Pembayaran", "Id", "ID", "id"]) ||
          asString(pickValue(paymentRow, pembayaranLabelKeys)),
        ),
      ]);

      const delivery = unique([
        ...asString(pickValue(row, ["mitra", "Mitra", "delivery", "Delivery"])).split(","),
        ...partnerRows.map((partner) =>
          findLinkedText(raw.mitra || [], pickValue(partner, ["id_mitra", "ID Mitra", "MITRA", "Mitra", "mitra"]), mitraLabelKeys, ["id_mitra", "ID Mitra", "Id", "ID", "id"]) ||
          asString(pickValue(partner, mitraLabelKeys)),
        ),
      ]);

      const openTime =
        asString(pickValue(row, ["jam_operasional", "Jam Operasional", "openTime", "jam_buka", "jam buka"]), "") ||
        operationTextForUmkm(id, raw.detailOperasional || [], raw.hari || [], raw.jamOperasional || []);

      const image =
        firstAttachmentUrl(pickValue(row, ["foto UMKM", "foto_UMKM", "foto_umkm", "Foto UMKM", "foto", "Foto", "gambar", "Gambar", "image", "Image", "thumbnail", "foto_url"])) ||
        fallbackImages[index % fallbackImages.length];

      const priceRaw = pickValue(row, ["harga", "Harga", "price", "Price", "range_harga", "Range Harga"]);

      return {
        id,
        name,
        category: normalizeCategory(category) || placeholderCategory,
        jenisMakanan,
        area: area || asString(pickValue(row, ["alamat", "Alamat"]), "Gelap Nyawang"),
        halal: asBoolean(pickValue(row, ["status_halal", "halal", "Halal", "is_halal", "Sertifikasi Halal"]), true),
        price: priceRaw ? formatPrice(priceRaw) : priceRangeFromMenus(menuList),
        rating: asNumber(pickValue(row, ["rating", "Rating", "nilai", "bintang"]), 4.7),
        distance: asString(pickValue(row, ["distance", "jarak", "Jarak"]), "Dekat ITB"),
        isOpen: asBoolean(pickValue(row, ["isOpen", "is_open", "Buka", "Status", "status", "status_aktif"]), true),
        image,
        delivery: delivery.length > 0 ? delivery : ["Cek langsung"],
        payment: payment.length > 0 ? payment : ["Cash/Tunai", "QRIS"],
        description: asString(
          pickValue(row, ["deskripsi_umkm", "deskripsi", "Deskripsi", "description", "Description", "keterangan", "Keterangan"]),
          `${name} adalah salah satu UMKM kuliner di area Gelap Nyawang. Menu dan detailnya terhubung dari tabel NocoDB.`,
        ),
        favoriteMenu: menuList
          .slice()
          .sort((a, b) => (asString(pickValue(b.raw, ["best_seller", "Best Seller"])) === "Ya" ? 1 : 0) - (asString(pickValue(a.raw, ["best_seller", "Best Seller"])) === "Ya" ? 1 : 0))
          .map((menu) => menu.name)
          .filter(Boolean)
          .slice(0, 5),
        menus: menuList,
        lat: asNumber(pickValue(row, ["lat", "latitude", "Latitude"]), -6.8908 + index * 0.0002),
        lng: asNumber(pickValue(row, ["lng", "long", "longitude", "Longitude"]), 107.6100 + index * 0.0002),
        openTime,
        raw: row,
      };
    });

  const categories = unique([
    ...umkm.flatMap((item) => [item.category, ...item.menus.map((menu) => menu.tasteCategory || "")]).map(normalizeCategory),
    ...(raw.kategoriRasa || []).map((item) => normalizeCategory(asString(pickValue(item, rasaLabelKeys)))),
  ]).filter((value) => value && value !== placeholderCategory);

  return {
    umkm,
    menus,
    categories,
    payments: unique([...umkm.flatMap((item) => item.payment), ...(raw.metodePembayaran || []).map((item) => asString(pickValue(item, pembayaranLabelKeys))) ]),
    areas: unique([...umkm.map((item) => item.area || ""), ...(raw.daerah || []).map((item) => asString(pickValue(item, daerahLabelKeys))) ]),
    partners: unique([...umkm.flatMap((item) => item.delivery), ...(raw.mitra || []).map((item) => asString(pickValue(item, mitraLabelKeys))) ]),
    source: "nocodb",
  };
}

export function dummyBundle(message?: string): StreetFoodBundle {
  const umkm = umkmData.map((item) => ({ ...item, menus: item.favoriteMenu.map((name, index) => ({ id: `${item.id}-menu-${index}`, umkmId: item.id, name })) }));
  return {
    umkm,
    menus: umkm.flatMap((item) => item.menus),
    categories: unique(umkm.map((item) => item.category).filter((item) => item.toLowerCase() !== "kuliner")),
    payments: unique(umkm.flatMap((item) => item.payment)),
    areas: ["Gelap Nyawang"],
    partners: unique(umkm.flatMap((item) => item.delivery)),
    source: "dummy",
    message,
  };
}
