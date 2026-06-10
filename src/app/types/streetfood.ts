export type DataSourceStatus = "dummy" | "nocodb" | "mixed";

export interface StreetFoodMenu {
  id: string;
  umkmId?: string;
  name: string;
  price?: string;
  priceNumber?: number;
  tasteCategory?: string;
  foodType?: string;
  image?: string;
  isBestSeller?: boolean;
  raw?: Record<string, unknown>;
}

export interface StreetFoodUMKM {
  id: string;
  name: string;
  category: string;
  jenisMakanan?: string;
  area?: string;
  halal: boolean;
  price: string;
  rating: number;
  distance: string;
  isOpen: boolean;
  image: string;
  delivery: string[];
  payment: string[];
  description: string;
  favoriteMenu: string[];
  menus: StreetFoodMenu[];
  lat: number;
  lng: number;
  openTime: string;
  raw?: Record<string, unknown>;
}

export interface StreetFoodBundle {
  umkm: StreetFoodUMKM[];
  menus: StreetFoodMenu[];
  categories: string[];
  payments: string[];
  areas: string[];
  partners: string[];
  source: DataSourceStatus;
  message?: string;
}

export type NocoTableKey =
  | "UMKM"
  | "MITRA"
  | "MENU"
  | "KATEGORI_RASA"
  | "METODE_PEMBAYARAN"
  | "DAERAH"
  | "JENIS_MAKANAN"
  | "UMKM_MITRA"
  | "BAHAN_BAKU"
  | "MENU_BAHAN"
  | "UMKM_PEMBAYARAN"
  | "HARI"
  | "JAM_OPERASIONAL"
  | "DETAIL_OPERASIONAL";

export type RawRecord = Record<string, unknown>;
