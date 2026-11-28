"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import { Heart, Search, Shuffle, SlidersHorizontal, X } from "lucide-react";
import {
  BOTANICAL_TYPES,
  EMOTION_OPTIONS,
  SEASON_CATEGORIES,
  type BotanicalType,
  type EmotionKey,
  type FlowerRecord,
  type SeasonCategory,
} from "@/types/flower";
import { useGarden } from "@/context/GardenContext";
import { FlowerCard } from "./FlowerCard";

function subscribeToLocation(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
}

function currentSearch() {
  return window.location.search;
}

export function ExploreGallery({
  flowers,
  id,
}: {
  flowers: FlowerRecord[];
  id?: string;
}) {
  const { favorites, surpriseMe } = useGarden();
  const locationSearch = useSyncExternalStore(subscribeToLocation, currentSearch, () => "");
  const locationParams = new URLSearchParams(locationSearch);
  const linkedEmotion = locationParams.get("emotion") ?? "";
  const linkedFavorites = locationParams.get("favorites") === "true";
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string>("");
  const [selectedSeason, setSelectedSeason] = useState<string>("");
  const [favoritesOnly, setFavoritesOnly] = useState<boolean | null>(null);
  const activeEmotion = selectedEmotion ?? linkedEmotion;
  const activeFavoritesOnly = favoritesOnly ?? linkedFavorites;

  const filteredFlowers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return flowers.filter((flower) => {
      if (activeFavoritesOnly && !favorites.includes(flower.slug)) return false;
      if (
        activeEmotion &&
        !flower.emotions.includes(activeEmotion as EmotionKey)
      ) {
        return false;
      }
      if (
        selectedType &&
        flower.botanicalType !== (selectedType as BotanicalType)
      ) {
        return false;
      }
      if (
        selectedSeason &&
        flower.seasonCategory !== (selectedSeason as SeasonCategory)
      ) {
        return false;
      }
      if (q) {
        const searchBlob = [
          flower.commonName,
          flower.scientificName,
          flower.family,
          flower.primaryMeaning,
          flower.shortDescription,
          flower.emotions.join(" "),
          flower.romanticMeaning.inLove,
          flower.romanticMeaning.emotionCommunicated,
          flower.typicalColors.join(" "),
          flower.nativeRegion,
        ]
          .join(" ")
          .toLowerCase();
        if (!searchBlob.includes(q)) return false;
      }
      return true;
    });
  }, [
    flowers,
    searchQuery,
    activeEmotion,
    selectedType,
    selectedSeason,
    activeFavoritesOnly,
    favorites,
  ]);

  const hasActiveFilters =
    Boolean(searchQuery) ||
    Boolean(activeEmotion) ||
    Boolean(selectedType) ||
    Boolean(selectedSeason) ||
    activeFavoritesOnly;

  const resetAll = () => {
    setSearchQuery("");
    setSelectedEmotion("");
    setSelectedType("");
    setSelectedSeason("");
    setFavoritesOnly(false);
    window.history.replaceState(null, "", window.location.pathname);
  };

  return (
    <section
      id={id}
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      {/* Section Heading */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#8A9B83]">
          Complete Botanical Collection
        </p>
        <h2 className="font-serif-display mt-3 text-4xl font-semibold tracking-tight text-[#1F3026] sm:text-5xl">
          Explore All 50 Flowers
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#4C5B4E]">
          Search by common or scientific name, plant family, or symbolic emotion to wander through every bloom in our digital herbarium.
        </p>
      </div>

      {/* Filter & Search Bar Panel */}
      <div className="mt-10 rounded-[28px] border border-[#E4DDD2] bg-[#FFFDF9] p-5 shadow-xs sm:p-7">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Search Input */}
          <div className="relative lg:col-span-5">
            <label htmlFor="flower-gallery-search" className="sr-only">
              Search flowers by name, scientific name, or symbolic meaning
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A9B83]" />
            <input
              id="flower-gallery-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, Rosa, loyalty, fragrance, Japan..."
              className="w-full rounded-full border border-[#DFD7CA] bg-[#FAF7F2] py-2.5 pl-11 pr-10 text-sm text-[#1F3026] placeholder:text-[#8B968B] focus:border-[#C07A84] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#78867A] hover:text-[#1F3026] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Botanical Category Select */}
          <div className="lg:col-span-3">
            <label htmlFor="flower-type-filter" className="sr-only">
              Filter by botanical category
            </label>
            <div className="relative">
              <select
                id="flower-type-filter"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full appearance-none rounded-full border border-[#DFD7CA] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F3026] focus:border-[#C07A84] focus:bg-white focus:outline-none cursor-pointer"
              >
                <option value="">All Botanical Categories</option>
                {BOTANICAL_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <SlidersHorizontal className="pointer-events-none absolute right-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#78867A]" />
            </div>
          </div>

          {/* Season Select */}
          <div className="lg:col-span-2">
            <label htmlFor="flower-season-filter" className="sr-only">
              Filter by flowering season
            </label>
            <select
              id="flower-season-filter"
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="w-full rounded-full border border-[#DFD7CA] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#1F3026] focus:border-[#C07A84] focus:bg-white focus:outline-none cursor-pointer"
            >
              <option value="">All Seasons</option>
              {SEASON_CATEGORIES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Favorites Only Toggle */}
          <div className="lg:col-span-2">
            <button
              type="button"
              onClick={() => setFavoritesOnly((v) => !v)}
              aria-pressed={activeFavoritesOnly}
              className={`flex w-full items-center justify-center gap-1.5 rounded-full border px-4 py-2.5 text-xs font-medium tracking-wide transition-all cursor-pointer ${
                activeFavoritesOnly
                  ? "border-[#C07A84] bg-[#F4DCE0] text-[#8E4350]"
                  : "border-[#DFD7CA] bg-[#FAF7F2] text-[#46554B] hover:border-[#C07A84]"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  activeFavoritesOnly ? "fill-[#C07A84] text-[#8E4350]" : ""
                }`}
              />
              <span>Favorites ({favorites.length})</span>
            </button>
          </div>
        </div>

        {/* Meaning-Based Filter Chips */}
        <div className="mt-5 border-t border-[#EEE7DC] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#78867A]">
              Meaning:
            </span>
            <button
              type="button"
              onClick={() => setSelectedEmotion("")}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                activeEmotion === ""
                  ? "border-[#1F3026] bg-[#1F3026] text-[#FAF7F2]"
                  : "border-[#E4DDD2] bg-[#FAF7F2] text-[#46554B] hover:border-[#C07A84]"
              }`}
            >
              All 50 Meanings
            </button>
            {EMOTION_OPTIONS.map((emotion) => {
              const active = activeEmotion === emotion;
              return (
                <button
                  key={emotion}
                  type="button"
                  onClick={() =>
                    setSelectedEmotion(active ? "" : emotion)
                  }
                  aria-pressed={active}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "border-[#C07A84] bg-[#F4DCE0] text-[#823845] shadow-xs"
                      : "border-[#E4DDD2] bg-[#FAF7F2] text-[#46554B] hover:border-[#C07A84] hover:bg-[#FAF1F2]"
                  }`}
                >
                  {emotion}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Status Line */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B796D]">
          <p>
            Showing{" "}
            <span className="font-semibold text-[#1F3026]">
              {filteredFlowers.length}
            </span>{" "}
            of <span className="font-semibold text-[#1F3026]">{flowers.length}</span>{" "}
            botanical specimens
            {activeEmotion ? ` symbolizing “${activeEmotion}”` : ""}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 font-medium text-[#9E5662] hover:underline cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Responsive Grid */}
      {filteredFlowers.length === 0 ? (
        <div className="mt-12 rounded-[28px] border border-dashed border-[#D6CBBF] bg-[#FFFDF9] px-6 py-16 text-center">
          <h3 className="font-serif-display text-2xl font-semibold text-[#1F3026]">
            No blooms match those exact notes
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5C6B5F]">
            {activeFavoritesOnly && favorites.length === 0
              ? "You haven't saved any favorite blooms yet—tap the heart icon on any flower card to begin your personal collection."
              : "Try loosening a seasonal or emotion filter, or let the garden choose a surprise bloom for you."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetAll}
              className="rounded-full bg-[#1F3026] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF7F2] hover:bg-[#2F4638] cursor-pointer"
            >
              Show All 50 Flowers
            </button>
            <button
              type="button"
              onClick={() => surpriseMe()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC9CC] bg-[#FFFDF9] px-5 py-2.5 text-xs font-medium text-[#8E4855] hover:bg-[#FAF1F2] cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Surprise Me</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredFlowers.map((flower) => (
            <FlowerCard key={flower.slug} flower={flower} variant="gallery" />
          ))}
        </div>
      )}
    </section>
  );
}
