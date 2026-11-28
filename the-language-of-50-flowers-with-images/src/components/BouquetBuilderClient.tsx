"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Flower2,
  Heart,
  Plus,
  Search,
  Share2,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import type { FlowerRecord } from "@/types/flower";
import { useGarden } from "@/context/GardenContext";
import { analyzeBouquetSymbolism } from "@/lib/bouquet-symbolism";
import { encodeBouquetLink } from "@/lib/bouquet-link";
import { getShareOrigin } from "@/lib/site-url";

const CURATED_PRESETS = [
  {
    name: "Romantic Vow",
    slugs: ["rose", "peony", "babys-breath", "ranunculus"],
  },
  {
    name: "Quiet Sanctuary",
    slugs: ["lavender", "chamomile-none-placeholder", "jasmine", "lotus", "lily"].filter(
      (s) => s !== "chamomile-none-placeholder"
    ),
  },
  {
    name: "Faithful Memory",
    slugs: ["forget-me-not", "iris", "globe-amaranth", "carnation"],
  },
  {
    name: "Spring Awakening",
    slugs: ["cherry-blossom", "daffodil", "sweet-pea", "ranunculus-butterfly"],
  },
];

export function BouquetBuilderClient({
  flowers,
  publicSiteOrigin,
}: {
  flowers: FlowerRecord[];
  publicSiteOrigin: string | null;
}) {
  const {
    bouquetSlugs,
    favorites,
    toggleBouquetFlower,
    removeBouquetFlower,
    setBouquetFromSlugs,
    clearBouquet,
    showToast,
  } = useGarden();

  const [pickerQuery, setPickerQuery] = useState("");
  const [title, setTitle] = useState("A Quiet Letter in Petals");
  const [recipientNote, setRecipientNote] = useState("");
  const [dedication, setDedication] = useState("");
  const [savedCard, setSavedCard] = useState<{
    path: string;
    shareUrl: string | null;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const flowerMap = useMemo(
    () => new Map(flowers.map((f) => [f.slug, f])),
    [flowers]
  );

  const selectedFlowers = useMemo(
    () =>
      bouquetSlugs
        .map((s) => flowerMap.get(s))
        .filter((f): f is FlowerRecord => Boolean(f)),
    [bouquetSlugs, flowerMap]
  );

  const analysis = useMemo(
    () => analyzeBouquetSymbolism(selectedFlowers),
    [selectedFlowers]
  );

  const filteredPicker = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    if (!q) return flowers;
    return flowers.filter((f) =>
      `${f.commonName} ${f.scientificName} ${f.primaryMeaning} ${f.emotions.join(
        " "
      )}`
        .toLowerCase()
        .includes(q)
    );
  }, [flowers, pickerQuery]);

  const handleSaveBouquet = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFlowers.length === 0) return;

    const path = `/bouquet/shared?card=${encodeBouquetLink({
      title,
      recipientNote,
      dedication,
      flowerSlugs: selectedFlowers.map((flower) => flower.slug),
    })}`;
    const shareOrigin = publicSiteOrigin ?? getShareOrigin(window.location.origin);
    setCopied(false);
    setSavedCard({
      path,
      shareUrl: shareOrigin ? new URL(path, shareOrigin).href : null,
    });
    showToast("Your bouquet card is ready to share.");
  };

  const handleCopy = async () => {
    if (!savedCard?.shareUrl) return;
    try {
      await navigator.clipboard.writeText(savedCard.shareUrl);
      setCopied(true);
      showToast("Shareable bouquet link copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast("Link ready—copy it from the box below.");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C07A84]">
          Virtual Floristry Atelier
        </p>
        <h1 className="font-serif-display mt-3 text-4xl font-semibold tracking-tight text-[#1F3026] sm:text-5xl lg:text-6xl">
          Build Your Own Bouquet
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4C5B4E]">
          Select up to twelve flowers to compose a bouquet, discover what the blooms say together, and save a keepsake card.
        </p>
      </div>

      {/* Presets & Quick Load Bar */}
      <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#78867A]">
          Quick Inspirations:
        </span>
        {CURATED_PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            onClick={() => {
              setBouquetFromSlugs(preset.slugs);
              setTitle(preset.name);
              setSavedCard(null);
            }}
            className="rounded-full border border-[#DFD7CA] bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-medium text-[#3B493E] transition-colors hover:border-[#C07A84] hover:bg-[#FAF1F2] cursor-pointer"
          >
            {preset.name}
          </button>
        ))}
        {favorites.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setBouquetFromSlugs(favorites.slice(0, 12));
              setSavedCard(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC9CC] bg-[#FAF1F2] px-3.5 py-1.5 text-xs font-medium text-[#8E4855] hover:bg-[#F4DCE0] cursor-pointer"
          >
            <Heart className="h-3 w-3 fill-[#C07A84]" />
            <span>Load My Favorites ({favorites.length})</span>
          </button>
        )}
      </div>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
        {/* LEFT: VISUAL BOUQUET CANVAS & COMBINED SYMBOLISM */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-[32px] border border-[#E4DDD2] bg-[#FFFDF9] p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between border-b border-[#EFE7DC] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A9B83]">
                  Your Ribbon-Tied Composition
                </p>
                <h2 className="font-serif-display text-2xl font-semibold text-[#1F3026]">
                  {selectedFlowers.length}{" "}
                  {selectedFlowers.length === 1 ? "Stem" : "Stems"} Selected{" "}
                  <span className="text-sm font-normal text-[#78867A]">
                    / 12 max
                  </span>
                </h2>
              </div>

              {selectedFlowers.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    clearBouquet();
                    setSavedCard(null);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#8E4855] hover:underline cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear Stems</span>
                </button>
              )}
            </div>

            {/* Visual Fanned Bouquet Stage */}
            {selectedFlowers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DFC9CC] bg-[#FAF1F2] text-[#C07A84]">
                  <Flower2 className="h-7 w-7" />
                </div>
                <h3 className="font-serif-display mt-4 text-2xl font-semibold text-[#1F3026]">
                  Your bouquet ribbon is open
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#5C6B5F]">
                  Choose stems from the botanical library beside this canvas—or select a preset above—to compose a bespoke floral message.
                </p>
              </div>
            ) : (
              <>
                <div className="relative mt-6 overflow-hidden rounded-[26px] border border-[#EFE7DC] bg-gradient-to-b from-[#FAF7F2] to-[#F3ECE1] px-4 py-8">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <AnimatePresence>
                      {selectedFlowers.map((flower, idx) => {
                        const tilt =
                          ((idx - (selectedFlowers.length - 1) / 2) * 3.5);
                        return (
                          <motion.div
                            key={flower.slug}
                            layout
                            initial={{ opacity: 0, scale: 0.85, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0, rotate: tilt }}
                            exit={{ opacity: 0, scale: 0.75 }}
                            transition={{ duration: 0.3 }}
                            className="group relative flex flex-col items-center"
                          >
                            <div
                              className="relative h-22 w-22 overflow-hidden rounded-full border-2 border-[#FFFDF9] shadow-md sm:h-24 sm:w-24"
                              style={{
                                boxShadow: `0 10px 24px -8px ${flower.accentColor}88`,
                              }}
                            >
                              <Image
                                src={flower.imageUrl}
                                alt={flower.commonName}
                                fill
                                sizes="96px"
                                className="object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => removeBouquetFlower(flower.slug)}
                                aria-label={`Remove ${flower.commonName}`}
                                className="absolute inset-0 flex items-center justify-center bg-[#1F3026]/55 text-white opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
                              >
                                <X className="h-5 w-5" />
                              </button>
                            </div>
                            <Link
                              href={`/flowers/${flower.slug}`}
                              className="mt-1.5 text-[11px] font-medium text-[#1F3026] hover:text-[#9E5662]"
                            >
                              {flower.commonName}
                            </Link>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* Decorative Silk Ribbon Knot */}
                  <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#8E4855]">
                    <span className="h-px w-14 bg-[#DFC9CC]" />
                    <span className="font-script-hand text-xl">
                      tied in botanical silk
                    </span>
                    <span className="h-px w-14 bg-[#DFC9CC]" />
                  </div>
                </div>

                {/* Combined Symbolism Analysis */}
                {analysis && (
                  <div className="mt-6 space-y-5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C07A84]">
                        Combined Bouquet Symbolism
                      </p>
                      <h3 className="font-serif-display mt-1 text-3xl font-semibold text-[#1F3026]">
                        {analysis.headline}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#3B493E]">
                        {analysis.narrative}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {analysis.topEmotions.map((item) => (
                        <span
                          key={item.emotion}
                          className="rounded-full border border-[#E1C4CA] bg-[#FAF1F2] px-3 py-1 text-xs font-medium text-[#7D3A47]"
                        >
                          {item.emotion}
                        </span>
                      ))}
                    </div>

                    <div className="grid gap-3 rounded-2xl border border-[#EFE7DC] bg-[#FAF7F2] p-4 sm:grid-cols-2">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#78867A]">
                          Color Harmony
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#3B493E]">
                          {analysis.paletteColors.join(" · ")}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#78867A]">
                          Ideal Occasions
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#3B493E]">
                          {analysis.occasions.join(" · ")}
                        </p>
                      </div>
                    </div>

                    {/* Save & Share Bouquet Card */}
                    <form
                      onSubmit={handleSaveBouquet}
                      className="space-y-3 rounded-2xl border border-[#DFD7CA] bg-[#F4EFE6]/70 p-5"
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6F8268]">
                        <Share2 className="h-3.5 w-3.5" />
                        <span>Save a Bouquet Keepsake</span>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="bouquet-title"
                            className="block text-[11px] font-medium text-[#46554B]"
                          >
                            Bouquet Title
                          </label>
                          <input
                            id="bouquet-title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            maxLength={120}
                            className="mt-1 w-full rounded-xl border border-[#D8CFC2] bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#1F3026] focus:border-[#C07A84] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="bouquet-recipient"
                            className="block text-[11px] font-medium text-[#46554B]"
                          >
                            For Whom (Optional)
                          </label>
                          <input
                            id="bouquet-recipient"
                            type="text"
                            value={recipientNote}
                            onChange={(e) => setRecipientNote(e.target.value)}
                            placeholder="e.g., For Clara"
                            maxLength={120}
                            className="mt-1 w-full rounded-xl border border-[#D8CFC2] bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#1F3026] focus:border-[#C07A84] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="bouquet-dedication"
                          className="block text-[11px] font-medium text-[#46554B]"
                        >
                          Personal Message Card (Optional)
                        </label>
                        <textarea
                          id="bouquet-dedication"
                          rows={2}
                          value={dedication}
                          onChange={(e) => setDedication(e.target.value)}
                          placeholder="Write a tender note to accompany these stems..."
                          maxLength={400}
                          className="mt-1 w-full rounded-xl border border-[#D8CFC2] bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#1F3026] focus:border-[#C07A84] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F3026] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#2F4638] cursor-pointer"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-[#E9C5CB]" />
                        <span>Create Shareable Bouquet Link</span>
                      </button>

                      {savedCard && (
                        <div className="mt-3 rounded-xl border border-[#99AE95] bg-[#FFFDF9] p-3.5">
                          <p role="status" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4E6449]">
                            Bouquet saved
                          </p>
                          {savedCard.shareUrl ? (
                            <div className="mt-1.5 flex items-center gap-2">
                              <input
                                type="text"
                                readOnly
                                aria-label="Shareable bouquet URL"
                                value={savedCard.shareUrl}
                                className="min-w-0 flex-1 rounded-lg border border-[#E4DDD2] bg-[#FAF7F2] px-2.5 py-1.5 text-xs text-[#1F3026]"
                              />
                              <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#1F3026] px-3 py-1.5 text-xs font-medium text-white cursor-pointer"
                              >
                                {copied ? (
                                  <Check className="h-3.5 w-3.5" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" />
                                )}
                                <span>{copied ? "Copied" : "Copy"}</span>
                              </button>
                            </div>
                          ) : (
                            <p className="mt-1.5 text-xs leading-relaxed text-[#46554B]">
                              No public share link is available at this address. You can still open your saved card here.
                            </p>
                          )}
                          <Link
                            href={savedCard.path}
                            className="mt-2 inline-block text-xs font-medium text-[#8E4855] hover:underline"
                          >
                            Open Saved Bouquet Card →
                          </Link>
                        </div>
                      )}
                    </form>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* RIGHT: 50-FLOWER PICKER LIBRARY */}
        <div className="lg:col-span-6">
          <div className="rounded-[32px] border border-[#E4DDD2] bg-[#FFFDF9] p-6 shadow-sm sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A9B83]">
                  Select Stems (50 Flowers)
                </p>
                <h2 className="font-serif-display text-2xl font-semibold text-[#1F3026]">
                  Botanical Stem Library
                </h2>
              </div>

              <div className="relative w-full sm:w-60">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8A9B83]" />
                <input
                  type="text"
                  value={pickerQuery}
                  onChange={(e) => setPickerQuery(e.target.value)}
                  placeholder="Filter blooms or meanings..."
                  className="w-full rounded-full border border-[#DFD7CA] bg-[#FAF7F2] py-2 pl-9 pr-3 text-xs text-[#1F3026] focus:border-[#C07A84] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 grid max-h-[680px] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
              {filteredPicker.map((flower) => {
                const selected = bouquetSlugs.includes(flower.slug);
                return (
                  <button
                    key={flower.slug}
                    type="button"
                    onClick={() => {
                      toggleBouquetFlower(flower.slug);
                      setSavedCard(null);
                    }}
                    aria-pressed={selected}
                    className={`flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-all cursor-pointer ${
                      selected
                        ? "border-[#6F8268] bg-[#EEF3EC] shadow-xs"
                        : "border-[#E4DDD2] bg-[#FAF7F2] hover:border-[#C07A84] hover:bg-[#FFFDF9]"
                    }`}
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={flower.imageUrl}
                        alt={flower.commonName}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-serif-display truncate text-lg font-semibold text-[#1F3026]">
                        {flower.commonName}
                      </p>
                      <p className="truncate text-[11px] text-[#6F8268]">
                        {flower.primaryMeaning}
                      </p>
                    </div>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        selected
                          ? "bg-[#1F3026] text-white"
                          : "border border-[#D8CFC2] bg-white text-[#46554B]"
                      }`}
                    >
                      {selected ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
