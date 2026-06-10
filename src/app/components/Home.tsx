import { useEffect, useMemo, useState } from "react";
import { Search, MapPin, Star, Clock, CreditCard, Utensils, Database, RefreshCw, ChevronLeft, ChevronRight, SlidersHorizontal, BarChart3, PieChart as PieChartIcon } from "lucide-react";
import { useNavigate } from "react-router";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from "recharts";
import { useStreetFoodData } from "../hooks/useStreetFoodData";
import type { StreetFoodMenu, StreetFoodUMKM } from "../types/streetfood";

const MENU_PER_PAGE = 9;
const BEST_SELLER_PER_PAGE = 6;

type MenuCard = StreetFoodMenu & {
  shop: StreetFoodUMKM;
};

const MENU_ID_REMOTE_PHOTO_GROUPS: Array<{ fotoUrl: string; ids: number[] }> = [
  { fotoUrl: "https://loremflickr.com/600/400/noodle,soup", ids: [6, 17, 18, 19, 20, 21, 22, 23, 24, 30, 31, 72, 79, 81, 140, 141, 142, 143, 144, 145, 146, 147, 158, 159, 160, 161] },
  { fotoUrl: "https://loremflickr.com/600/400/friedchicken", ids: [1, 2, 3, 4, 5, 7, 8, 9, 10, 13, 14, 15, 16, 25, 26, 27, 28, 29, 32, 33, 34, 35, 36, 37, 38, 39] },
  { fotoUrl: "https://loremflickr.com/600/400/satay,grilled", ids: [198, 210, 215, 227, 243, 244, 247, 248, 270, 272, 274, 284, 294, 295, 360, 364, 373, 374, 394, 396, 399, 402, 406, 408, 411, 414] },
  { fotoUrl: "https://loremflickr.com/600/400/dimsum,steamed", ids: [169, 170, 256, 257, 258, 259, 260, 262, 263, 264, 265, 350, 391, 393, 419] },
  { fotoUrl: "https://loremflickr.com/600/400/icedtea", ids: [45, 46, 47, 48, 49, 50, 51, 52, 62, 63, 64, 67, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98] },
  { fotoUrl: "https://loremflickr.com/600/400/coffee,hot", ids: [55, 56, 57, 58, 59, 60, 61, 68, 69, 202, 204, 329, 369, 372, 416, 438, 439, 441] },
  { fotoUrl: "https://loremflickr.com/600/400/snack", ids: [103, 104, 105, 106, 107, 108, 109, 110, 449, 450, 451] },
  { fotoUrl: "https://loremflickr.com/600/400/dessert", ids: [101, 102, 121, 122, 123, 124, 125, 174, 245, 246, 445, 446] },
  { fotoUrl: "https://loremflickr.com/600/400/sambal,sauce", ids: [176, 177] },
  { fotoUrl: "https://loremflickr.com/600/400/friedonion,topping", ids: [41] },
  { fotoUrl: "https://loremflickr.com/600/400/stirfry,vegetable", ids: [11, 12, 173, 219, 298, 336, 345, 346, 347, 348] },
  { fotoUrl: "https://loremflickr.com/600/400/food,meal", ids: [40, 42, 43, 44, 53, 54, 65, 66, 70, 71, 73, 74, 75, 76, 77, 78, 80, 82, 83, 84, 99, 100, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 162, 163, 164, 165, 166, 167, 168, 171, 172, 175, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 199, 200, 201, 203, 205, 206, 207, 208, 209, 211, 212, 213, 214, 216, 217, 218, 220, 221, 222, 223, 224, 225, 226, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 249, 250, 251, 252, 253, 254, 255, 261, 266, 267, 268, 269, 271, 273, 275, 276, 277, 278, 279, 280, 281, 282, 283, 285, 286, 287, 288, 289, 290, 291, 292, 293, 296, 297, 299, 300, 301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 327, 328, 330, 331, 332, 333, 334, 335, 337, 338, 339, 340, 341, 342, 343, 344, 349, 351, 352, 353, 354, 355, 356, 357, 358, 359, 361, 362, 363, 365, 366, 367, 368, 370, 371, 375, 376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389, 390, 392, 395, 397, 398, 400, 401, 403, 404, 405, 407, 409, 410, 412, 413, 415, 417, 418, 420, 421, 422, 423, 424, 425, 426, 427, 428, 429, 430, 431, 432, 433, 434, 435, 436, 437, 440, 442, 443, 444, 447, 448, 452, 453, 454, 455, 456, 457, 458, 459, 460, 461, 462, 463, 464, 465, 466, 467, 468, 469, 470, 471, 472, 473, 474, 475, 476, 477, 478, 479, 480, 481, 482, 483, 484, 485, 486] },
];

const MENU_ID_TO_REMOTE_PHOTO = new Map<number, string>(
  MENU_ID_REMOTE_PHOTO_GROUPS.flatMap((group) => group.ids.map((id) => [id, group.fotoUrl] as [number, string]))
);

function menuIdNumber(menu: Pick<StreetFoodMenu, "id"> & { raw?: Record<string, unknown> }) {
  const candidates = [
    menu.id,
    menu.raw?.id_menu,
    menu.raw?.Id,
    menu.raw?.ID,
  ];

  for (const candidate of candidates) {
    const value = Number(String(candidate ?? "").replace(/[^0-9]/g, ""));
    if (Number.isFinite(value) && value > 0) return value;
  }

  return undefined;
}

const FOOD_TYPE_REMOTE_PHOTOS: Record<string, string> = {
  "Berkuah": "https://loremflickr.com/600/400/noodle,soup",
  "Kering / Goreng": "https://loremflickr.com/600/400/friedchicken",
  "Bakar / Panggang": "https://loremflickr.com/600/400/satay,grilled",
  "Kukus / Rebus": "https://loremflickr.com/600/400/dimsum,steamed",
  "Minuman Dingin": "https://loremflickr.com/600/400/icedtea",
  "Minuman Panas": "https://loremflickr.com/600/400/coffee,hot",
  "Camilan / Snack": "https://loremflickr.com/600/400/snack",
  "Dessert / Manisan": "https://loremflickr.com/600/400/dessert",
  "Saus": "https://loremflickr.com/600/400/sambal,sauce",
  "Topping": "https://loremflickr.com/600/400/friedonion,topping",
  "Tumisan": "https://loremflickr.com/600/400/stirfry,vegetable",
};

const FALLBACK_PAYMENT_DATA = [
  { name: "QRIS", value: 65, color: "#FF7A00" },
  { name: "Cash", value: 25, color: "#FDBA74" },
  { name: "Transfer", value: 10, color: "#FED7AA" },
];

function sourceLabel(source: string) {
  if (source === "nocodb") return "NocoDB";
  if (source === "mixed") return "NocoDB + JSON backup";
  return "Dummy fallback";
}

function normalText(value: string) {
  return value.toLowerCase().trim();
}

function isUsefulCategory(value: string) {
  const clean = normalText(value);
  return clean !== "" && clean !== "kuliner" && clean !== "makanan" && clean !== "food" && clean !== "belum diisi";
}

function shortenLabel(value: string, limit = 18) {
  if (value.length <= limit) return value;
  return `${value.slice(0, limit - 1)}…`;
}

function menuImageFor(menu: Pick<StreetFoodMenu, "id" | "name" | "foodType" | "tasteCategory" | "image"> & { raw?: Record<string, unknown> }) {
  if (menu.image) return menu.image;

  const idMenu = menuIdNumber(menu);
  if (idMenu && MENU_ID_TO_REMOTE_PHOTO.has(idMenu)) return MENU_ID_TO_REMOTE_PHOTO.get(idMenu)!;

  if (menu.foodType && FOOD_TYPE_REMOTE_PHOTOS[menu.foodType]) return FOOD_TYPE_REMOTE_PHOTOS[menu.foodType];

  const text = normalText([menu.name, menu.foodType, menu.tasteCategory].filter(Boolean).join(" "));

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

function parseMoneyInput(value: string) {
  const digits = value.replace(/[^0-9]/g, "");
  if (!digits) return undefined;
  const parsed = Number(digits);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function parseCompactNumber(token: string) {
  const clean = token.toLowerCase().replace(/rp|\s/g, "");
  if (!clean) return undefined;
  if (clean.endsWith("rb") || clean.endsWith("k")) {
    const raw = clean.replace(/rb|k/g, "").replace(/\./g, "");
    const value = Number(raw);
    return Number.isFinite(value) ? value * 1000 : undefined;
  }
  const raw = clean.replace(/\./g, "");
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
}

function parseSearchPriceFilter(input: string) {
  const raw = input.trim();
  const tokenMatches = [...raw.matchAll(/(?:rp\s*)?\d[\d.]*\s*(?:rb|k)?/gi)].map((match) => match[0]);
  const priceValues = tokenMatches.map(parseCompactNumber).filter((value): value is number => Boolean(value && value > 0));
  const hasRangeSeparator = /(\-|s\/d|sd|sampai|hingga|to)/i.test(raw);

  let min: number | undefined;
  let max: number | undefined;

  if (priceValues.length >= 2 && hasRangeSeparator) {
    min = Math.min(priceValues[0], priceValues[1]);
    max = Math.max(priceValues[0], priceValues[1]);
  } else if (priceValues.length >= 1) {
    max = priceValues[0];
  }

  const textQuery = normalText(
    raw
      .replace(/(?:rp\s*)?\d[\d.]*\s*(?:rb|k)?/gi, " ")
      .replace(/\b(s\/d|sd|sampai|hingga|to)\b/gi, " ")
      .replace(/\-/g, " ")
      .replace(/\s+/g, " ")
  );

  return { textQuery, min, max };
}

function formatRupiah(value?: number) {
  if (!value || !Number.isFinite(value)) return "Rp -";
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
}

function menuPriceNumber(menu: StreetFoodMenu) {
  if (typeof menu.priceNumber === "number" && Number.isFinite(menu.priceNumber)) return menu.priceNumber;
  return parseMoneyInput(menu.price || "");
}

function compactList(values: string[], limit = 2) {
  const clean = values.filter(Boolean);
  if (clean.length <= limit) return clean.join(", ");
  return `${clean.slice(0, limit).join(", ")} +${clean.length - limit}`;
}

function buildUnknownShop(menu: StreetFoodMenu): StreetFoodUMKM {
  return {
    id: `__missing-shop-${menu.umkmId || menu.id}`,
    name: menu.umkmId ? `UMKM #${menu.umkmId}` : "UMKM belum terhubung",
    category: menu.tasteCategory || "Belum diisi",
    jenisMakanan: menu.foodType || "",
    area: "Gelap Nyawang",
    halal: true,
    price: menu.price || "Rp -",
    rating: 4.7,
    distance: "Dekat ITB",
    isOpen: true,
    image: menuImageFor(menu),
    delivery: ["Cek langsung"],
    payment: ["Cash/Tunai", "QRIS"],
    description: "Menu ini sudah terbaca dari tabel MENU, tetapi relasi id_umkm belum cocok dengan tabel UMKM.",
    favoriteMenu: [menu.name],
    menus: [menu],
    lat: -6.8908,
    lng: 107.61,
    openTime: "Cek langsung",
    raw: {},
  };
}

function sortMenusBySystem(a: MenuCard, b: MenuCard) {
  const bestSeller = Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller));
  if (bestSeller !== 0) return bestSeller;

  const priceA = menuPriceNumber(a) ?? Number.POSITIVE_INFINITY;
  const priceB = menuPriceNumber(b) ?? Number.POSITIVE_INFINITY;
  if (priceA !== priceB) return priceA - priceB;

  return a.name.localeCompare(b.name, "id-ID");
}

function buildPageItems(totalPages: number, currentPage: number) {
  if (totalPages <= 9) return Array.from({ length: totalPages }, (_, index) => index + 1);

  const items: Array<number | string> = [1];
  let start = Math.max(2, currentPage - 2);
  let end = Math.min(totalPages - 1, currentPage + 2);

  if (currentPage <= 4) {
    start = 2;
    end = 6;
  }

  if (currentPage >= totalPages - 3) {
    start = totalPages - 5;
    end = totalPages - 1;
  }

  if (start > 2) items.push("start-ellipsis");
  for (let page = start; page <= end; page += 1) items.push(page);
  if (end < totalPages - 1) items.push("end-ellipsis");
  items.push(totalPages);

  return items;
}

function renderPagination(currentPage: number, totalPages: number, setPage: (page: number) => void) {
  const pageItems = buildPageItems(totalPages, currentPage);

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <button
        onClick={() => setPage(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" /> Sebelumnya
      </button>

      {pageItems.map((item) =>
        typeof item === "number" ? (
          <button
            key={item}
            onClick={() => setPage(item)}
            className={`h-10 w-10 rounded-full border text-sm font-bold ${item === currentPage ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-[var(--color-border-subtle)] bg-white text-slate-600"}`}
          >
            {item}
          </button>
        ) : (
          <span key={item} className="px-2 text-slate-400">
            ...
          </span>
        )
      )}

      <button
        onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40"
      >
        Berikutnya <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function MenuCardView({ menu, navigate }: { menu: MenuCard; navigate: ReturnType<typeof useNavigate> }) {
  const price = menuPriceNumber(menu);
  return (
    <div
      onClick={() => !menu.shop.id.startsWith("__missing-shop") && navigate(`/umkm/${menu.shop.id}`)}
      className="group bg-white rounded-2xl overflow-hidden border border-[var(--color-border-subtle)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
    >
      <div className="relative h-44 md:h-52 w-full overflow-hidden">
        <img src={menu.image || menu.shop.image || "/images/hero-gelap-nyawang.jpg"} alt={menu.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        {menu.isBestSeller && (
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold shadow-sm bg-[var(--color-primary)] text-white">
            Best seller
          </div>
        )}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star className="w-3.5 h-3.5 fill-[var(--color-primary)] text-[var(--color-primary)]" />
          <span className="text-xs font-bold">{menu.shop.rating}</span>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-bold text-lg leading-tight group-hover:text-[var(--color-primary)] transition-colors">{menu.name}</h3>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">di {menu.shop.name}</p>
          </div>
          <span className="text-sm font-bold text-[var(--color-primary)] whitespace-nowrap">{price ? formatRupiah(price) : menu.price || "Rp -"}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {menu.tasteCategory && isUsefulCategory(menu.tasteCategory) && (
            <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-[var(--color-primary)]">{menu.tasteCategory}</span>
          )}
          {menu.foodType && <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-slate-600">{menu.foodType}</span>}
          <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-bold text-green-700">{menu.shop.isOpen ? "Buka" : "Tutup"}</span>
        </div>

        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
          {menu.name} tersedia di {menu.shop.name}. Rentang harga pada UMKM ini: {menu.shop.price}.
        </p>

        <div className="grid grid-cols-2 gap-2 text-xs text-[var(--color-text-muted)] mt-auto">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[var(--color-primary)]" />
            <span className="line-clamp-1">{menu.shop.area || menu.shop.distance}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[var(--color-primary)]" />
            <span className="line-clamp-1">{menu.shop.openTime}</span>
          </div>
          <div className="flex items-center gap-1.5 col-span-2">
            <CreditCard className="w-4 h-4 text-[var(--color-primary)]" />
            {compactList(menu.shop.payment, 3)}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Home() {
  const navigate = useNavigate();
  const { umkm, menus, categories, payments, source, message, loading } = useStreetFoodData();
  const [query, setQuery] = useState("");
  const [selectedTaste, setSelectedTaste] = useState("Semua");
  const [currentPage, setCurrentPage] = useState(1);
  const [bestSellerPage, setBestSellerPage] = useState(1);

  const shopById = useMemo(() => {
    const map = new Map<string, StreetFoodUMKM>();
    umkm.forEach((shop) => {
      const candidates = [shop.id, String(shop.raw?.id_umkm || ""), String(shop.raw?.Id || ""), String(shop.raw?.ID || ""), String(shop.raw?.ncRecordId || "")].filter(Boolean);
      candidates.forEach((id) => map.set(id, shop));
    });
    return map;
  }, [umkm]);

  const allMenuCards = useMemo<MenuCard[]>(() => {
    return menus
      .filter((menu) => menu.name && !menu.name.toLowerCase().startsWith("menu "))
      .map((menu) => {
        const directShop = menu.umkmId ? shopById.get(String(menu.umkmId)) : undefined;
        const relationShop = umkm.find((shop) => shop.menus.some((shopMenu) => shopMenu.id === menu.id));
        return { ...menu, image: menuImageFor(menu), shop: directShop || relationShop || buildUnknownShop(menu) };
      })
      .sort(sortMenusBySystem);
  }, [menus, shopById, umkm]);

  const tasteFilters = useMemo(() => {
    const fromMenus = allMenuCards.map((menu) => menu.tasteCategory || "").filter(isUsefulCategory);
    return Array.from(new Set([...fromMenus, ...categories.filter(isUsefulCategory)])).slice(0, 12);
  }, [allMenuCards, categories]);

  const priceNumbers = useMemo(() => allMenuCards.map(menuPriceNumber).filter((value): value is number => Boolean(value && value > 0)).sort((a, b) => a - b), [allMenuCards]);
  const searchPriceFilter = useMemo(() => parseSearchPriceFilter(query), [query]);

  const filteredMenus = useMemo(() => {
    return allMenuCards
      .filter((menu) => {
        const price = menuPriceNumber(menu);
        // Search sengaja difokuskan ke data MENU + harga.
        // Nama UMKM tidak dimasukkan agar keyword seperti "bebek" tidak otomatis
        // menampilkan semua menu dari UMKM bernama Bebek Stallone.
        const haystack = normalText([
          menu.name,
          menu.price,
          menu.priceNumber ? String(menu.priceNumber) : "",
          menu.tasteCategory,
          menu.foodType,
        ].filter(Boolean).join(" "));

        const matchQuery = !searchPriceFilter.textQuery || haystack.includes(searchPriceFilter.textQuery);
        const matchTaste = selectedTaste === "Semua" || normalText(menu.tasteCategory || "") === normalText(selectedTaste);
        const matchMin = !searchPriceFilter.min || Boolean(price && price >= searchPriceFilter.min);
        const matchMax = !searchPriceFilter.max || Boolean(price && price <= searchPriceFilter.max);
        return matchQuery && matchTaste && matchMin && matchMax;
      })
      .sort(sortMenusBySystem);
  }, [allMenuCards, searchPriceFilter, selectedTaste]);

  useEffect(() => {
    setCurrentPage(1);
    setBestSellerPage(1);
  }, [query, selectedTaste]);

  const totalPages = Math.max(1, Math.ceil(filteredMenus.length / MENU_PER_PAGE));
  const paginatedMenus = filteredMenus.slice((currentPage - 1) * MENU_PER_PAGE, currentPage * MENU_PER_PAGE);

  const visibleUmkmCount = useMemo(() => new Set(filteredMenus.map((menu) => menu.shop.id)).size, [filteredMenus]);
  const cheapMenuCount = useMemo(() => priceNumbers.filter((price) => price <= 20000).length, [priceNumbers]);

  const filteredBestSellerMenus = useMemo(() => filteredMenus.filter((menu) => menu.isBestSeller), [filteredMenus]);
  const bestSellerTotalPages = Math.max(1, Math.ceil(filteredBestSellerMenus.length / BEST_SELLER_PER_PAGE));
  const paginatedBestSellers = filteredBestSellerMenus.slice((bestSellerPage - 1) * BEST_SELLER_PER_PAGE, bestSellerPage * BEST_SELLER_PER_PAGE);

  const chartCategories = useMemo(() => {
    const counter = new Map<string, number>();
    for (const menu of filteredMenus) {
      if (isUsefulCategory(menu.tasteCategory || "")) counter.set(menu.tasteCategory || "", (counter.get(menu.tasteCategory || "") || 0) + 1);
    }
    const colors = ["#FF7A00", "#FDBA74", "#FB923C", "#F97316", "#FED7AA", "#EA580C"];
    return Array.from(counter.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, value], index) => ({ name: shortenLabel(name), fullName: name, value, color: colors[index % colors.length] }));
  }, [filteredMenus]);

  const chartFoodTypes = useMemo(() => {
    const counter = new Map<string, number>();
    for (const menu of filteredMenus) {
      const label = menu.foodType?.trim() || "Belum diisi";
      counter.set(label, (counter.get(label) || 0) + 1);
    }
    return Array.from(counter.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, value]) => ({ name: shortenLabel(name), fullName: name, value }));
  }, [filteredMenus]);

  const paymentChartData = useMemo(() => {
    if (!payments.length) return FALLBACK_PAYMENT_DATA;
    return payments.map((name, index) => ({
      name,
      value: umkm.filter((item) => item.payment.includes(name)).length || 1,
      color: ["#FF7A00", "#FDBA74", "#FB923C", "#F97316", "#FED7AA"][index % 5],
    }));
  }, [payments, umkm]);

  const popularTags = useMemo(() => {
    const bestSeller = allMenuCards.filter((menu) => menu.isBestSeller).map((menu) => menu.name);
    const fromMenu = allMenuCards.map((menu) => menu.name).slice(0, 8);
    return Array.from(new Set([...bestSeller, ...fromMenu, "Ayam", "Seblak", "Nasi"])).filter(Boolean).slice(0, 6);
  }, [allMenuCards]);

  return (
    <div className="flex flex-col w-full pb-8">
      <section className="relative w-full max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12 flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <div className="w-full md:w-1/2 flex flex-col gap-6 z-10">
          <div className="inline-flex items-center gap-2 bg-[var(--color-accent-cream)] border border-[var(--color-primary)]/20 px-3 py-1.5 rounded-full w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-primary)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-primary)]" />
            </span>
            <span className="text-xs font-semibold text-[var(--color-primary)]">Live: Street Food Gelap Nyawang</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight">
            Jelajahi menu street food <br /> <span className="text-[var(--color-primary)]">terbaik</span> di Gelap Nyawang
          </h1>
          <p className="text-[var(--color-text-muted)] text-base md:text-lg leading-relaxed max-w-xl">
            Website direktori kuliner UMKM StreetFood Gelap Nyawang membantu pengguna menelusuri menu berdasarkan nama makanan, kategori rasa, jenis menu, dan rentang harga secara ringkas dari basis data UMKM dan MENU.
          </p>

          <div className="relative mt-2 w-full max-w-xl">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="text"
              className="w-full pl-12 pr-4 py-4 bg-white border border-[var(--color-border-subtle)] rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50 focus:border-[var(--color-primary)] transition-all text-sm md:text-base"
              placeholder="Cari menu atau harga (contoh: ayam 20000 / 10000-20000)..."
            />
            <button className="absolute inset-y-2 right-2 bg-[var(--color-primary)] text-white px-6 rounded-xl font-semibold text-sm hover:bg-[var(--color-primary-hover)] transition-colors hidden md:block">Cari</button>
          </div>

          <p className="text-xs text-[var(--color-text-muted)] max-w-xl -mt-1">
            Range harga database: {priceNumbers.length ? `${formatRupiah(priceNumbers[0])} – ${formatRupiah(priceNumbers[priceNumbers.length - 1])}` : "belum ada harga"}. Gunakan format seperti <b>20000</b> untuk menu ≤ Rp20.000 atau <b>10000-20000</b> untuk rentang harga.
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-1">
            <span className="text-sm text-[var(--color-text-muted)] mr-2">Populer:</span>
            {popularTags.map((tag) => (
              <button key={tag} onClick={() => setQuery(tag)} className="px-3 py-1 bg-white border border-[var(--color-border-subtle)] rounded-full text-xs font-medium text-[var(--color-text-main)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] cursor-pointer transition-colors">
                {tag}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
            <span>
              Sumber data: <b className="text-[var(--color-text-main)]">{sourceLabel(source)}</b>
              {message ? ` — ${message}` : ""}
            </span>
          </div>
        </div>

        <div className="w-full md:w-1/2 relative mt-8 md:mt-0">
          <div className="relative aspect-[4/3] md:aspect-square w-full max-w-lg mx-auto rounded-3xl overflow-hidden shadow-2xl">
            <img src="/images/hero-gelap-nyawang.jpg" alt="Street Food Gelap Nyawang" className="object-cover w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Jalan%20Gelap%20Nyawang%20Bandung"
            target="_blank"
            rel="noreferrer"
            aria-label="Buka lokasi Jalan Gelap Nyawang di Google Maps"
            title="Buka di Google Maps"
            className="absolute -bottom-6 -left-4 md:-bottom-8 md:-left-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 transition-transform hover:-translate-y-1 hover:shadow-2xl border border-[var(--color-border-subtle)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50"
          >
            <div className="bg-[var(--color-accent-beige)] p-3 rounded-full"><MapPin className="text-[var(--color-primary)] w-6 h-6" /></div>
            <div>
              <p className="font-bold text-sm">Jln Gelap Nyawang</p>
              <p className="text-xs text-[var(--color-text-muted)]">Klik buka Google Maps</p>
            </div>
          </a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 py-8 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total UMKM", value: `${umkm.length}+`, icon: "🏪" },
            { label: "Total Menu", value: String(allMenuCards.length), icon: "🍽️" },
            { label: "Menu ≤ 20rb", value: String(cheapMenuCount), icon: "💸" },
            { label: "Kategori Rasa", value: String(tasteFilters.length || chartCategories.length || 0), icon: "🍜" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white p-5 rounded-2xl border border-[var(--color-border-subtle)] shadow-sm flex flex-col gap-2 hover:shadow-md transition-shadow">
              <div className="text-2xl">{stat.icon}</div>
              <div>
                <h4 className="text-3xl font-bold text-[var(--color-text-main)]">{stat.value}</h4>
                <p className="text-sm text-[var(--color-text-muted)] font-medium mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="jelajah" className="max-w-7xl mx-auto px-4 md:px-6 pt-12 pb-4 w-full sticky top-[72px] md:top-20 z-40 bg-[var(--color-bg-base)]/90 backdrop-blur-md">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-2">
          <div>
            <h2 className="text-2xl font-bold">Rekomendasi Menu</h2>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">Menampilkan data menu beserta UMKM pemiliknya. Filter rasa diterapkan pada menu sesuai struktur basis data.</p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">Ditemukan <b>{filteredMenus.length}</b> menu dari <b>{visibleUmkmCount}</b> UMKM.</p>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide max-w-full">
            <span className="hidden md:inline-flex items-center gap-1 text-xs font-bold text-[var(--color-text-muted)] mr-1"><SlidersHorizontal className="h-4 w-4" /> Rasa</span>
            {["Semua", ...tasteFilters].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedTaste(category)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${selectedTaste === category ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]" : "bg-white border-[var(--color-border-subtle)] hover:border-[var(--color-primary)]"}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 w-full mb-16">
        {filteredMenus.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[var(--color-border-subtle)] p-10 text-center">
            <h3 className="text-xl font-bold mb-2">Menu tidak ditemukan</h3>
            <p className="text-[var(--color-text-muted)]">Coba ubah kata kunci pencarian atau filter rasa yang dipilih.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedMenus.map((menu) => <MenuCardView key={`${menu.shop.id}-${menu.id}`} menu={menu} navigate={navigate} />)}
            </div>
            {totalPages > 1 && renderPagination(currentPage, totalPages, setCurrentPage)}
          </>
        )}
      </section>

      <section id="favorit" className="max-w-7xl mx-auto px-4 md:px-6 w-full mb-16 scroll-mt-28">
        <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold">Menu Best Seller</h2>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">Bagian favorit ini mengikuti filter aktif. Jadi kalau kamu memilih rasa tertentu, daftar best seller juga ikut menyesuaikan.</p>
          </div>
          <button onClick={() => setSelectedTaste("Semua")} className="w-fit rounded-full border border-[var(--color-border-subtle)] bg-white px-4 py-2 text-sm font-semibold hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
            Reset filter rasa
          </button>
        </div>

        {filteredBestSellerMenus.length === 0 ? (
          <div className="rounded-3xl border border-[var(--color-border-subtle)] bg-white p-8 text-center">
            <h3 className="text-lg font-bold">Belum ada best seller yang cocok</h3>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">Coba ubah filter rasa atau kata kunci pencarian untuk melihat best seller lain.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {paginatedBestSellers.map((menu) => <MenuCardView key={`best-${menu.shop.id}-${menu.id}`} menu={menu} navigate={navigate} />)}
            </div>
            {bestSellerTotalPages > 1 && renderPagination(bestSellerPage, bestSellerTotalPages, setBestSellerPage)}
          </>
        )}
      </section>

      <section id="statistik" className="max-w-7xl mx-auto px-4 md:px-6 w-full mb-16">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Statistik Menu</h2>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Visualisasi ini dihitung langsung dari data menu yang sedang aktif, jadi lebih relevan terhadap hasil pencarian dan filter rasa.</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-[var(--color-border-subtle)] shadow-sm xl:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-[var(--color-primary)]" />
              <div>
                <h3 className="font-bold">Top Jenis Menu</h3>
                <p className="text-xs text-[var(--color-text-muted)]">Menampilkan 6 jenis menu dengan jumlah item terbanyak.</p>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartFoodTypes.length ? chartFoodTypes : [{ name: "Belum diisi", value: 1 }]} layout="vertical" margin={{ left: 20, right: 20, top: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" allowDecimals={false} />
                  <YAxis dataKey="name" type="category" width={120} tickLine={false} axisLine={false} />
                  <Tooltip formatter={(value: number, _name, props: any) => [value, props?.payload?.fullName || props?.payload?.name]} />
                  <Bar dataKey="value" fill="var(--color-primary)" radius={[0, 10, 10, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[var(--color-border-subtle)] shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <PieChartIcon className="w-5 h-5 text-[var(--color-primary)]" />
              <div>
                <h3 className="font-bold">Kategori Rasa</h3>
                <p className="text-xs text-[var(--color-text-muted)]">Distribusi 6 kategori rasa paling dominan.</p>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartCategories.length ? chartCategories : [{ name: "Belum diisi", value: 1, color: "#FF7A00" }]} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={2}>
                    {(chartCategories.length ? chartCategories : [{ color: "#FF7A00" }]).map((entry, index) => <Cell key={index} fill={entry.color} />)}
                  </Pie>
                  <Tooltip formatter={(value: number, _name, props: any) => [value, props?.payload?.fullName || props?.payload?.name]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
              {chartCategories.map((item) => (
                <div key={item.fullName} className="flex items-center gap-2 rounded-xl bg-[var(--color-accent-cream)]/60 px-3 py-2">
                  <span className="inline-block h-3 w-3 rounded-full" style={{ background: item.color }} />
                  <span className="font-medium text-slate-700">{item.fullName}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[var(--color-border-subtle)] shadow-sm xl:col-span-3">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-[var(--color-primary)]" />
              <div>
                <h3 className="font-bold">Metode Pembayaran UMKM</h3>
                <p className="text-xs text-[var(--color-text-muted)]">Ringkasan metode pembayaran yang tersedia pada data UMKM.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {paymentChartData.map((item) => (
                <div key={item.name} className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-accent-cream)]/40 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-700">{item.name}</span>
                    <span className="text-xl font-black text-[var(--color-primary)]">{item.value}</span>
                  </div>
                  <div className="mt-3 h-2 w-full rounded-full bg-white">
                    <div className="h-2 rounded-full" style={{ width: `${Math.max(12, (item.value / Math.max(...paymentChartData.map((d) => d.value))) * 100)}%`, background: item.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
