"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Heart,
  Plus,
  RefreshCw,
  Shuffle,
  Sparkles,
} from "lucide-react";
import type { FlowerRecord } from "@/types/flower";
import { useGarden } from "@/context/GardenContext";
import {
  FloatingPetals,
  InteractiveBreezeFlower,
} from "@/components/animations/BotanicalEffects";

export function FlowerOfDayClient({
  initialFlower,
  allFlowers,
  formattedDate,
}: {
  initialFlower: FlowerRecord;
  allFlowers: FlowerRecord[];
  formattedDate: string;
}) {
  const [displayedFlower, setDisplayedFlower] =
    useState<FlowerRecord>(initialFlower);
  const {
    isFavorite,
    toggleFavorite,
    isInBouquet,
    toggleBouquetFlower,
    surpriseMe,
  } = useGarden();

  const isDailyPick = displayedFlower.slug === initialFlower.slug;
  const fav = isFavorite(displayedFlower.slug);
  const inBouquet = isInBouquet(displayedFlower.slug);

  const handleRandomHighlight = () => {
    const pool = allFlowers.filter((f) => f.slug !== displayedFlower.slug);
    const next = pool[Math.floor(Math.random() * pool.length)] ?? allFlowers[0];
    setDisplayedFlower(next);
  };

  return (
    <div className="relative overflow-hidden py-12 sm:py-16">
      <FloatingPetals className="opacity-55" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DFC9CC] bg-[#FFFDF9] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E4855]">
            <CalendarDays className="h-3.5 w-3.5" />
            <span>{formattedDate}</span>
          </div>
          <h1 className="font-serif-display mt-4 text-4xl font-semibold text-[#1F3026] sm:text-5xl lg:text-6xl">
            Flower of the Day
          </h1>
          <p className="mt-3 text-base text-[#4C5B4E]">
            A daily moment of stillness in the garden—pairing living botany, symbolic meaning, and a brief curiosity to carry through your day.
          </p>
        </div>

        {/* Main Editorial Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={displayedFlower.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-10 overflow-hidden rounded-[36px] border border-[#E4DDD2] bg-[#FFFDF9] shadow-[0_24px_60px_-24px_rgba(31,48,38,0.16)]"
          >
            <div className="grid lg:grid-cols-12">
              <div className="relative min-h-[380px] bg-[#EFE7DC] lg:col-span-5">
                <Image
                  src={displayedFlower.imageUrl}
                  alt={displayedFlower.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F3026]/55 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-[#FAF7F2]/90 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1F3026] backdrop-blur-sm">
                  <Sparkles className="h-3 w-3 text-[#C07A84]" />
                  <span>
                    {isDailyPick
                      ? "Today's Featured Bloom"
                      : "Spontaneous Garden Draw"}
                  </span>
                </span>
                <div className="absolute bottom-5 left-5 right-5 text-[#FAF7F2]">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#EFE7DC]">
                    {displayedFlower.family} · {displayedFlower.nativeRegion}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-11 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h2 className="font-serif-display text-4xl font-semibold text-[#1F3026] sm:text-5xl">
                        {displayedFlower.commonName}
                      </h2>
                      <p className="font-serif-display mt-1 text-xl italic text-[#6F8268]">
                        {displayedFlower.scientificName}
                      </p>
                    </div>

                    <InteractiveBreezeFlower
                      flower={{
                        id: `fotd-${displayedFlower.slug}`,
                        name: displayedFlower.commonName,
                        whisper: displayedFlower.primaryMeaning,
                        petalColor: displayedFlower.accentColor,
                        centerColor: "#EBC878",
                        stemHeight: 54,
                      }}
                    />
                  </div>

                  <div className="mt-4">
                    <span className="inline-block rounded-full border border-[#DFC9CC] bg-[#FAF1F2] px-4 py-1.5 text-xs font-semibold text-[#8E4855]">
                      Meaning: {displayedFlower.primaryMeaning}
                    </span>
                  </div>

                  {/* Romantic Description */}
                  <p className="font-serif-display mt-6 text-xl leading-relaxed text-[#2F3E34]">
                    {displayedFlower.romanticDescription}
                  </p>

                  {/* Interesting Fact Highlight */}
                  <div className="mt-6 rounded-2xl border border-[#DCE4DA] bg-[#F5F8F4] p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5D7057]">
                      Did You Know? · Interesting Botanical Fact
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#3B493E]">
                      {displayedFlower.interestingFacts[0]}
                    </p>
                  </div>

                  {/* Quote */}
                  <p className="font-script-hand mt-6 text-2xl text-[#8E4E59]">
                    “{displayedFlower.quote}”
                  </p>
                </div>

                {/* Action Bar */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#EFE7DC] pt-6">
                  <Link
                    href={`/flowers/${displayedFlower.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1F3026] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#2E4537]"
                  >
                    <span>Explore Full Profile</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleFavorite(displayedFlower.slug)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-3 text-xs font-medium transition-colors cursor-pointer ${
                      fav
                        ? "border-[#C07A84] bg-[#F4DCE0] text-[#823845]"
                        : "border-[#D8CFC2] bg-[#FAF7F2] text-[#1F3026] hover:border-[#C07A84]"
                    }`}
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        fav ? "fill-[#C07A84] text-[#823845]" : ""
                      }`}
                    />
                    <span>{fav ? "Favorited" : "Save"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleBouquetFlower(displayedFlower.slug)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-3 text-xs font-medium transition-colors cursor-pointer ${
                      inBouquet
                        ? "border-[#6F8268] bg-[#EEF3EC] text-[#1F3026]"
                        : "border-[#D8CFC2] bg-[#FAF7F2] text-[#1F3026] hover:border-[#6F8268]"
                    }`}
                  >
                    {inBouquet ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                    <span>{inBouquet ? "In Bouquet" : "Add to Bouquet"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRandomHighlight}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC9CC] bg-[#FFFDF9] px-4 py-3 text-xs font-medium text-[#8E4855] hover:bg-[#FAF1F2] cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Draw Another Bloom</span>
                  </button>

                  {!isDailyPick && (
                    <button
                      type="button"
                      onClick={() => setDisplayedFlower(initialFlower)}
                      className="text-xs font-medium text-[#6F8268] hover:underline cursor-pointer"
                    >
                      Return to Today’s Pick
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => surpriseMe(displayedFlower.slug)}
                    className="ml-auto hidden items-center gap-1 text-xs font-medium text-[#5C6B5F] hover:text-[#1F3026] sm:inline-flex cursor-pointer"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    <span>Open Random Profile</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
