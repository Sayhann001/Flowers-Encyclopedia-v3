"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { useRouter } from "next/navigation";
import { MotionConfig } from "framer-motion";
import type { FlowerRecord } from "@/types/flower";

const FAVORITES_STORAGE_KEY = "floriography_50_favorites_v1";
const BOUQUET_STORAGE_KEY = "floriography_50_bouquet_v1";
const EMPTY_SLUGS: string[] = [];

const listeners = new Set<() => void>();
const snapshotCache = new Map<string, { raw: string | null; parsed: string[] }>();

function emitStorageChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeStorage(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (
      e.key === FAVORITES_STORAGE_KEY ||
      e.key === BOUQUET_STORAGE_KEY ||
      e.key === null
    ) {
      callback();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function readStorageArray(key: string): string[] {
  if (typeof window === "undefined") return EMPTY_SLUGS;
  try {
    const raw = window.localStorage.getItem(key);
    const cached = snapshotCache.get(key);
    if (cached && cached.raw === raw) {
      return cached.parsed;
    }
    let parsed: string[] = EMPTY_SLUGS;
    if (raw) {
      const json = JSON.parse(raw);
      if (Array.isArray(json)) {
        parsed = json.filter((s): s is string => typeof s === "string");
      }
    }
    snapshotCache.set(key, { raw, parsed });
    return parsed;
  } catch {
    return EMPTY_SLUGS;
  }
}

function writeStorageArray(key: string, next: string[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(key, raw);
    snapshotCache.set(key, { raw, parsed: next });
    emitStorageChange();
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

function getServerSnapshot(): string[] {
  return EMPTY_SLUGS;
}

interface GardenContextValue {
  allFlowers: FlowerRecord[];
  favorites: string[];
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  clearFavorites: () => void;
  bouquetSlugs: string[];
  isInBouquet: (slug: string) => boolean;
  toggleBouquetFlower: (slug: string) => void;
  addBouquetFlower: (slug: string) => void;
  removeBouquetFlower: (slug: string) => void;
  setBouquetFromSlugs: (slugs: string[]) => void;
  clearBouquet: () => void;
  favoritesDrawerOpen: boolean;
  setFavoritesDrawerOpen: (open: boolean) => void;
  surpriseMe: (excludeSlug?: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const GardenContext = createContext<GardenContextValue | null>(null);

export function GardenProvider({
  children,
  initialFlowers,
}: {
  children: React.ReactNode;
  initialFlowers: FlowerRecord[];
}) {
  const router = useRouter();
  const [allFlowers] = useState<FlowerRecord[]>(initialFlowers);
  const [favoritesDrawerOpen, setFavoritesDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const favorites = useSyncExternalStore(
    subscribeStorage,
    () => readStorageArray(FAVORITES_STORAGE_KEY),
    getServerSnapshot
  );

  const bouquetSlugs = useSyncExternalStore(
    subscribeStorage,
    () => readStorageArray(BOUQUET_STORAGE_KEY),
    getServerSnapshot
  );

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const isFavorite = useCallback(
    (slug: string) => favorites.includes(slug),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (slug: string) => {
      const flower = allFlowers.find((f) => f.slug === slug);
      const current = readStorageArray(FAVORITES_STORAGE_KEY);
      if (current.includes(slug)) {
        writeStorageArray(
          FAVORITES_STORAGE_KEY,
          current.filter((s) => s !== slug)
        );
        showToast(
          flower
            ? `Removed ${flower.commonName} from your saved favorites`
            : "Removed from saved favorites"
        );
      } else {
        writeStorageArray(FAVORITES_STORAGE_KEY, [...current, slug]);
        showToast(
          flower
            ? `Saved ${flower.commonName} to your botanical favorites`
            : "Saved to favorites"
        );
      }
    },
    [allFlowers, showToast]
  );

  const clearFavorites = useCallback(() => {
    writeStorageArray(FAVORITES_STORAGE_KEY, []);
    showToast("Cleared saved favorites");
  }, [showToast]);

  const isInBouquet = useCallback(
    (slug: string) => bouquetSlugs.includes(slug),
    [bouquetSlugs]
  );

  const addBouquetFlower = useCallback(
    (slug: string) => {
      const flower = allFlowers.find((f) => f.slug === slug);
      const current = readStorageArray(BOUQUET_STORAGE_KEY);
      if (current.includes(slug)) return;
      if (current.length >= 12) {
        showToast("Your bouquet already holds 12 blooms—remove one to swap.");
        return;
      }
      writeStorageArray(BOUQUET_STORAGE_KEY, [...current, slug]);
      showToast(
        flower
          ? `Added ${flower.commonName} to your bouquet`
          : "Added bloom to bouquet"
      );
    },
    [allFlowers, showToast]
  );

  const removeBouquetFlower = useCallback((slug: string) => {
    const current = readStorageArray(BOUQUET_STORAGE_KEY);
    writeStorageArray(
      BOUQUET_STORAGE_KEY,
      current.filter((s) => s !== slug)
    );
  }, []);

  const toggleBouquetFlower = useCallback(
    (slug: string) => {
      const flower = allFlowers.find((f) => f.slug === slug);
      const current = readStorageArray(BOUQUET_STORAGE_KEY);
      if (current.includes(slug)) {
        writeStorageArray(
          BOUQUET_STORAGE_KEY,
          current.filter((s) => s !== slug)
        );
        showToast(
          flower
            ? `Removed ${flower.commonName} from your bouquet`
            : "Removed bloom from bouquet"
        );
        return;
      }
      if (current.length >= 12) {
        showToast("Your bouquet holds up to 12 blooms.");
        return;
      }
      writeStorageArray(BOUQUET_STORAGE_KEY, [...current, slug]);
      showToast(
        flower
          ? `Added ${flower.commonName} to your bouquet`
          : "Added bloom to bouquet"
      );
    },
    [allFlowers, showToast]
  );

  const setBouquetFromSlugs = useCallback((slugs: string[]) => {
    writeStorageArray(
      BOUQUET_STORAGE_KEY,
      Array.from(new Set(slugs)).slice(0, 12)
    );
  }, []);

  const clearBouquet = useCallback(() => {
    writeStorageArray(BOUQUET_STORAGE_KEY, []);
    showToast("Cleared your bouquet stems");
  }, [showToast]);

  const surpriseMe = useCallback(
    (excludeSlug?: string) => {
      if (allFlowers.length === 0) return;
      const pool = excludeSlug
        ? allFlowers.filter((f) => f.slug !== excludeSlug)
        : allFlowers;
      const chosen =
        pool[Math.floor(Math.random() * pool.length)] ?? allFlowers[0];
      showToast(`Discovering ${chosen.commonName} (${chosen.scientificName})`);
      router.push(`/flowers/${chosen.slug}`);
    },
    [allFlowers, router, showToast]
  );

  const value = useMemo(
    () => ({
      allFlowers,
      favorites,
      isFavorite,
      toggleFavorite,
      clearFavorites,
      bouquetSlugs,
      isInBouquet,
      toggleBouquetFlower,
      addBouquetFlower,
      removeBouquetFlower,
      setBouquetFromSlugs,
      clearBouquet,
      favoritesDrawerOpen,
      setFavoritesDrawerOpen,
      surpriseMe,
      toastMessage,
      showToast,
    }),
    [
      allFlowers,
      favorites,
      isFavorite,
      toggleFavorite,
      clearFavorites,
      bouquetSlugs,
      isInBouquet,
      toggleBouquetFlower,
      addBouquetFlower,
      removeBouquetFlower,
      setBouquetFromSlugs,
      clearBouquet,
      favoritesDrawerOpen,
      surpriseMe,
      toastMessage,
      showToast,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <GardenContext.Provider value={value}>{children}</GardenContext.Provider>
    </MotionConfig>
  );
}

export function useGarden() {
  const ctx = useContext(GardenContext);
  if (!ctx) {
    throw new Error("useGarden must be used inside GardenProvider");
  }
  return ctx;
}
