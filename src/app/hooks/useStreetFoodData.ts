import { useCallback, useEffect, useMemo, useState } from "react";
import { clearStreetFoodDataCache, fetchStreetFoodBundle } from "../services/nocodb";
import type { StreetFoodBundle } from "../types/streetfood";
import { normalizeNocoBundle } from "../services/normalizers";
import { localExportSeed } from "../data/localExportSeed";
import { flattenNocoRecord } from "../utils/record";

const CACHE_KEY = "streetfood:user-bundle:v9";
const CACHE_TTL_MS = 1000 * 60 * 10; // 10 menit

type CachedBundle = {
  savedAt: number;
  bundle: StreetFoodBundle;
};

function localSeedBundle(): StreetFoodBundle {
  const bundle = normalizeNocoBundle({
    umkm: (localExportSeed.UMKM || []).map((item) => flattenNocoRecord(item)),
    menu: (localExportSeed.MENU || []).map((item) => flattenNocoRecord(item)),
    kategoriRasa: (localExportSeed.KATEGORI_RASA || []).map((item) => flattenNocoRecord(item)),
    jenisMakanan: (localExportSeed.JENIS_MAKANAN || []).map((item) => flattenNocoRecord(item)),
    metodePembayaran: (localExportSeed.METODE_PEMBAYARAN || []).map((item) => flattenNocoRecord(item)),
    daerah: (localExportSeed.DAERAH || []).map((item) => flattenNocoRecord(item)),
    hari: (localExportSeed.HARI || []).map((item) => flattenNocoRecord(item)),
    jamOperasional: (localExportSeed.JAM_OPERASIONAL || []).map((item) => flattenNocoRecord(item)),
    detailOperasional: (localExportSeed.DETAIL_OPERASIONAL || []).map((item) => flattenNocoRecord(item)),
    mitra: (localExportSeed.MITRA || []).map((item) => flattenNocoRecord(item)),
    umkmMitra: (localExportSeed.UMKM_MITRA || []).map((item) => flattenNocoRecord(item)),
    umkmPembayaran: (localExportSeed.UMKM_PEMBAYARAN || []).map((item) => flattenNocoRecord(item)),
  });

  return {
    ...bundle,
    source: "mixed",
    message: "Data awal dari JSON backup lokal agar tampilan langsung penuh, lalu disinkronkan ke NocoDB di background.",
  };
}

function initialBundle() {
  return readCachedBundle() || localSeedBundle();
}


function readCachedBundle() {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as CachedBundle;
    if (!parsed?.bundle || !parsed.savedAt) return null;
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;

    return parsed.bundle;
  } catch {
    return null;
  }
}

function saveCachedBundle(bundle: StreetFoodBundle) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        savedAt: Date.now(),
        bundle,
      } satisfies CachedBundle)
    );
  } catch {
    // localStorage penuh / blocked: abaikan, app tetap jalan.
  }
}

export function clearUserBundleCache() {
  if (typeof window !== "undefined") window.localStorage.removeItem(CACHE_KEY);
  clearStreetFoodDataCache();
}

export function useStreetFoodData() {
  const [bundle, setBundle] = useState<StreetFoodBundle>(() => initialBundle());
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const refresh = useCallback(async (forceRefresh = false) => {
    if (forceRefresh) {
      clearUserBundleCache();
      setRefreshing(true);
    } else {
      setLoading((current) => current && !readCachedBundle());
    }

    try {
      const result = await fetchStreetFoodBundle({ forceRefresh });
      setBundle(result);
      saveCachedBundle(result);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const run = async () => {
      try {
        const result = await fetchStreetFoodBundle();
        if (!isMounted) return;
        setBundle(result);
        saveCachedBundle(result);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    run();

    const handleDataChanged = () => {
      if (!isMounted) return;
      refresh(true);
    };

    const handleFocus = () => {
      // Saat balik dari admin/NocoDB/Vercel, refresh pelan-pelan tanpa bikin layar blank.
      if (!isMounted || document.visibilityState !== "visible") return;
      refresh(true);
    };

    window.addEventListener("streetfood:data-changed", handleDataChanged);
    window.addEventListener("focus", handleFocus);

    return () => {
      isMounted = false;
      window.removeEventListener("streetfood:data-changed", handleDataChanged);
      window.removeEventListener("focus", handleFocus);
    };
  }, [refresh]);

  return useMemo(() => ({ ...bundle, loading, refreshing, refresh }), [bundle, loading, refreshing, refresh]);
}
