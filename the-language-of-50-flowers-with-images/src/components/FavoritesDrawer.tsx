"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Flower2, Heart, Plus, Trash2, X } from "lucide-react";
import { useGarden } from "@/context/GardenContext";

export function FavoritesDrawer() {
  const {
    allFlowers,
    favorites,
    toggleFavorite,
    clearFavorites,
    favoritesDrawerOpen,
    setFavoritesDrawerOpen,
    setBouquetFromSlugs,
  } = useGarden();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFavoritesDrawerOpen(false);
      }
    };
    if (favoritesDrawerOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [favoritesDrawerOpen, setFavoritesDrawerOpen]);

  const savedFlowers = favorites
    .map((slug) => allFlowers.find((f) => f.slug === slug))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));

  return (
    <AnimatePresence>
      {favoritesDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFavoritesDrawerOpen(false)}
            className="fixed inset-0 bg-[#1F3026]/35 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            aria-label="Saved Favorite Flowers"
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E4DDD2] bg-[#FAF7F2] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E4DDD2] px-6 py-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#8A9B83]">
                  Personal Keepsakes
                </p>
                <h2 className="font-serif-display text-2xl font-semibold text-[#1F3026]">
                  Your Favorite Blooms ({savedFlowers.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setFavoritesDrawerOpen(false)}
                aria-label="Close favorites drawer"
                className="rounded-full border border-[#E4DDD2] bg-[#FFFDF9] p-2 text-[#46554B] hover:border-[#C07A84] hover:text-[#1F3026] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedFlowers.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#DFC9CC] bg-[#FFFDF9] text-[#C07A84]">
                    <Heart className="h-6 w-6" />
                  </div>
                  <h3 className="font-serif-display text-xl font-medium text-[#1F3026]">
                    Your herbarium press is waiting
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5C6B5F]">
                    Tap the heart icon on any of our 50 botanical flowers to preserve them here in your browser for effortless revisiting.
                  </p>
                  <Link
                    href="/explore"
                    onClick={() => setFavoritesDrawerOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1F3026] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF7F2] transition-colors hover:bg-[#2F4638]"
                  >
                    <span>Explore 50 Flowers</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {savedFlowers.map((flower) => (
                    <div
                      key={flower.slug}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#E4DDD2] bg-[#FFFDF9] p-3 shadow-xs"
                    >
                      <Link
                        href={`/flowers/${flower.slug}`}
                        onClick={() => setFavoritesDrawerOpen(false)}
                        className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E4DDD2]"
                      >
                        <Image
                          src={flower.imageUrl}
                          alt={flower.imageAlt}
                          fill
                          sizes="64px"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/flowers/${flower.slug}`}
                          onClick={() => setFavoritesDrawerOpen(false)}
                          className="font-serif-display block truncate text-lg font-semibold text-[#1F3026] hover:text-[#9E5662]"
                        >
                          {flower.commonName}
                        </Link>
                        <p className="truncate text-xs italic text-[#6F8268]">
                          {flower.scientificName}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[#5C6B5F]">
                          {flower.primaryMeaning}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(flower.slug)}
                        aria-label={`Remove ${flower.commonName} from favorites`}
                        className="rounded-full p-2 text-[#9E5662] hover:bg-[#F9EFF1] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {savedFlowers.length > 0 && (
              <div className="border-t border-[#E4DDD2] bg-[#F4EFE6] px-6 py-4 space-y-2.5">
                <Link
                  href="/bouquet"
                  onClick={() => {
                    setBouquetFromSlugs(savedFlowers.map((f) => f.slug));
                    setFavoritesDrawerOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1F3026] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF7F2] transition-colors hover:bg-[#2E4537]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Arrange Favorites into a Bouquet</span>
                </Link>
                <div className="flex items-center justify-between pt-1">
                  <Link
                    href="/explore?favorites=true"
                    onClick={() => setFavoritesDrawerOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#46554B] hover:text-[#1F3026]"
                  >
                    <Flower2 className="h-3.5 w-3.5" />
                    <span>View in Gallery</span>
                  </Link>
                  <button
                    type="button"
                    onClick={clearFavorites}
                    className="text-xs text-[#8E5660] hover:underline cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
