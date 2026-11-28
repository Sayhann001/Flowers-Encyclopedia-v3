"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Flower2, Heart, Plus, Sparkles } from "lucide-react";
import {
  EMOTION_OPTIONS,
  type EmotionKey,
  type FlowerRecord,
} from "@/types/flower";
import { EMOTION_GUIDES } from "@/data/flowers";
import { useGarden } from "@/context/GardenContext";
import { BotanicalDivider } from "@/components/animations/BotanicalEffects";

function subscribeToLocation(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
}

export function MeaningFinderClient({ flowers }: { flowers: FlowerRecord[] }) {
  const locationSearch = useSyncExternalStore(
    subscribeToLocation,
    () => window.location.search,
    () => ""
  );
  const linkedEmotion = new URLSearchParams(locationSearch).get("emotion");
  const validLinkedEmotion = EMOTION_OPTIONS.includes(linkedEmotion as EmotionKey)
    ? (linkedEmotion as EmotionKey)
    : "True Love";
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionKey | null>(null);
  const activeEmotion = selectedEmotion ?? validLinkedEmotion;

  const {
    isFavorite,
    toggleFavorite,
    isInBouquet,
    toggleBouquetFlower,
    setBouquetFromSlugs,
  } = useGarden();

  const matchingFlowers = useMemo(
    () => flowers.filter((f) => f.emotions.includes(activeEmotion)),
    [flowers, activeEmotion]
  );

  const guide = EMOTION_GUIDES[activeEmotion];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C07A84]">
          Interactive Floriography Compass
        </p>
        <h1 className="font-serif-display mt-3 text-4xl font-semibold tracking-tight text-[#1F3026] sm:text-5xl lg:text-6xl">
          Flower Meaning Finder
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4C5B4E] sm:text-lg">
          Choose the feeling you wish to speak without words, and discover every flower whose botanical story and cultural heritage echo your heart.
        </p>
      </div>

      {/* 12 Emotion Selector Grid */}
      <div className="mt-10 rounded-[30px] border border-[#E4DDD2] bg-[#FFFDF9] p-5 shadow-xs sm:p-7">
        <p className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-[#78867A]">
          Select an Emotion ({EMOTION_OPTIONS.length} Sentiments)
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {EMOTION_OPTIONS.map((emotion) => {
            const active = selectedEmotion === emotion;
            const meta = EMOTION_GUIDES[emotion];
            const count = flowers.filter((f) =>
              f.emotions.includes(emotion)
            ).length;
            return (
              <button
                key={emotion}
                type="button"
                onClick={() => setSelectedEmotion(emotion)}
                aria-pressed={active}
                className={`group flex flex-col items-center justify-center rounded-2xl border px-3 py-3.5 text-center transition-all cursor-pointer ${
                  active
                    ? `${meta.accentBg} ${meta.accentBorder} ${meta.accentText} shadow-sm scale-[1.02]`
                    : "border-[#E4DDD2] bg-[#FAF7F2] text-[#3B493E] hover:border-[#C07A84] hover:bg-[#FAF1F2]/60"
                }`}
              >
                <span className="font-serif-display text-lg font-semibold leading-tight">
                  {emotion}
                </span>
                <span className="mt-1 text-[10px] tracking-wider opacity-75">
                  {count} Blooms
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Emotion Essay Banner */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeEmotion}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className={`mt-10 rounded-[30px] border p-7 sm:p-10 ${guide.accentBg} ${guide.accentBorder}`}
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2">
                <Sparkles className={`h-4 w-4 ${guide.accentText}`} />
                <span
                  className={`text-xs font-semibold uppercase tracking-[0.24em] ${guide.accentText}`}
                >
                  Sentiment Spotlight
                </span>
              </div>
              <h2 className="font-serif-display mt-2 text-3xl font-semibold text-[#1F3026] sm:text-4xl">
                Flowers of {guide.key}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#5C6B5F]">
                {guide.subtitle}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#2F3E34]">
                {guide.poeticEssay}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/bouquet"
                onClick={() =>
                  setBouquetFromSlugs(
                    matchingFlowers.slice(0, 5).map((f) => f.slug)
                  )
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#1F3026] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF7F2] shadow-sm transition-colors hover:bg-[#2E4537]"
              >
                <Flower2 className="h-4 w-4 text-[#E9C5CB]" />
                <span>Compose “{guide.key}” Bouquet</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <BotanicalDivider label={`${matchingFlowers.length} Matching Blooms`} />

      {/* Matching Flowers Explained */}
      <div className="grid gap-6 md:grid-cols-2">
        {matchingFlowers.map((flower) => {
          const fav = isFavorite(flower.slug);
          const inBouquet = isInBouquet(flower.slug);
          return (
            <article
              key={flower.slug}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-[#E4DDD2] bg-[#FFFDF9] shadow-xs transition-all hover:border-[#D3B6BA] sm:flex-row"
            >
              <Link
                href={`/flowers/${flower.slug}`}
                className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#EFE7DC] sm:aspect-auto sm:min-h-[210px] sm:w-52"
              >
                <Image
                  src={flower.imageUrl}
                  alt={flower.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 208px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-serif-display text-2xl font-semibold text-[#1F3026]">
                        <Link
                          href={`/flowers/${flower.slug}`}
                          className="hover:text-[#9E5662]"
                        >
                          {flower.commonName}
                        </Link>
                      </h3>
                      <p className="font-serif-display text-xs italic text-[#6F8268]">
                        {flower.scientificName}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleBouquetFlower(flower.slug)}
                        aria-label={`Toggle ${flower.commonName} in bouquet`}
                        className={`rounded-full border p-2 transition-colors cursor-pointer ${
                          inBouquet
                            ? "border-[#6F8268] bg-[#1F3026] text-white"
                            : "border-[#E4DDD2] bg-[#FAF7F2] text-[#46554B] hover:border-[#6F8268]"
                        }`}
                      >
                        {inBouquet ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(flower.slug)}
                        aria-label={`Toggle ${flower.commonName} favorite`}
                        className={`rounded-full border p-2 transition-colors cursor-pointer ${
                          fav
                            ? "border-[#C07A84] bg-[#F4DCE0] text-[#9E4554]"
                            : "border-[#E4DDD2] bg-[#FAF7F2] text-[#46554B] hover:border-[#C07A84]"
                        }`}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 ${
                            fav ? "fill-[#C07A84] text-[#9E4554]" : ""
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#9E5662]">
                    {flower.primaryMeaning}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#46554B]">
                    {flower.romanticMeaning.emotionCommunicated}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B796D]">
                    <span className="font-semibold text-[#3B493E]">
                      In Love &amp; Gifting:
                    </span>{" "}
                    {flower.romanticMeaning.whenGifted}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EFE7DC] pt-3.5">
                  <span className="text-[11px] text-[#78867A]">
                    {flower.romanticMeaning.loveArchetype}
                  </span>
                  <Link
                    href={`/flowers/${flower.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F3026] hover:text-[#9E5662]"
                  >
                    <span>Profile</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
