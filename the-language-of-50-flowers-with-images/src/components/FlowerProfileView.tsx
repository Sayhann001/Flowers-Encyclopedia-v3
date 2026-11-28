"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Compass,
  Flower2,
  Gift,
  Globe2,
  Heart,
  Leaf,
  Microscope,
  Plus,
  Quote,
  Shuffle,
  Sparkles,
} from "lucide-react";
import type { FlowerRecord } from "@/types/flower";
import { useGarden } from "@/context/GardenContext";
import {
  BotanicalDivider,
  InteractiveBreezeFlower,
  Reveal,
} from "@/components/animations/BotanicalEffects";
import { FlowerCard } from "@/components/FlowerCard";

export function FlowerProfileView({
  flower,
  relatedFlowers,
  prevFlower,
  nextFlower,
}: {
  flower: FlowerRecord;
  relatedFlowers: FlowerRecord[];
  prevFlower: FlowerRecord;
  nextFlower: FlowerRecord;
}) {
  const {
    isFavorite,
    toggleFavorite,
    isInBouquet,
    toggleBouquetFlower,
    surpriseMe,
  } = useGarden();

  const fav = isFavorite(flower.slug);
  const inBouquet = isInBouquet(flower.slug);
  const plateNum = String(flower.orderIndex).padStart(2, "0");

  return (
    <article className="pb-20">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-[#E4DDD2] bg-[#F4EFE6]/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#5C6B5F]">
            <Link href="/" className="hover:text-[#1F3026]">
              Home
            </Link>
            <span>/</span>
            <Link href="/explore" className="hover:text-[#1F3026]">
              Explore 50 Flowers
            </Link>
            <span>/</span>
            <span className="font-medium text-[#1F3026]">
              {flower.commonName}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="uppercase tracking-[0.2em] text-[#78867A]">
              Plate {plateNum} of 50
            </span>
            <button
              type="button"
              onClick={() => surpriseMe(flower.slug)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC9CC] bg-[#FFFDF9] px-3 py-1 font-medium text-[#8E4855] hover:bg-[#FAF1F2] cursor-pointer"
            >
              <Shuffle className="h-3 w-3" />
              <span>Surprise Me</span>
            </button>
          </div>
        </div>
      </div>

      {/* A. FLOWER INTRODUCTION HERO */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* High-res Botanical Portrait */}
          <Reveal className="lg:col-span-5">
            <div
              className="relative overflow-hidden rounded-[32px] border border-[#E4DDD2] bg-[#FFFDF9] p-3.5 shadow-[0_24px_60px_-24px_rgba(31,48,38,0.2)]"
              style={{
                boxShadow: `0 24px 60px -24px ${flower.accentColor}66`,
              }}
            >
              <div className="relative aspect-[4/4.7] w-full overflow-hidden rounded-[24px] bg-[#EFE7DC]">
                <Image
                  src={flower.imageUrl}
                  alt={flower.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3.5 flex items-center justify-between px-2 pb-1 text-[11px] text-[#6B796D]">
                <span className="uppercase tracking-[0.2em]">
                  Herbarium Plate No. {plateNum}
                </span>
                <span className="font-serif-display italic text-[#5C6B5F]">
                  {flower.scientificName}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Introduction Metadata & Controls */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#DFC9CC] bg-[#FAF1F2] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E4855]">
                {flower.primaryMeaning}
              </span>
              <span className="rounded-full border border-[#D8CFC2] bg-[#F4EFE6] px-3 py-1 text-[11px] font-medium text-[#46554B]">
                {flower.botanicalType}
              </span>
            </div>

            <h1 className="font-serif-display mt-4 text-5xl font-semibold leading-[1.05] tracking-tight text-[#1F3026] sm:text-6xl">
              {flower.commonName}
            </h1>
            <p className="font-serif-display mt-2 text-2xl italic text-[#6F8268]">
              {flower.scientificName}
            </p>

            <p className="mt-5 text-lg leading-relaxed text-[#3B493E]">
              {flower.shortDescription}
            </p>

            {/* Taxonomy Specification Grid */}
            <dl className="mt-7 grid grid-cols-1 gap-4 rounded-[26px] border border-[#E4DDD2] bg-[#FFFDF9] p-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#8A9B83]" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78867A]">
                    Plant Family
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#1F3026]">
                    {flower.family}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8A9B83]" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78867A]">
                    Native Region
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#1F3026]">
                    {flower.nativeRegion}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#8A9B83]" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78867A]">
                    Flowering Season
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#1F3026]">
                    {flower.floweringSeason}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#C07A84]" />
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78867A]">
                    Typical Colors
                  </dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {flower.typicalColors.map((c) => (
                      <span
                        key={c}
                        className="rounded-full bg-[#F4EFE6] px-2.5 py-0.5 text-xs font-medium text-[#3B493E]"
                      >
                        {c}
                      </span>
                    ))}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Interactive Emotions Pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#78867A]">
                Emotions:
              </span>
              {flower.emotions.map((em) => (
                <Link
                  key={em}
                  href={`/meanings?emotion=${encodeURIComponent(em)}`}
                  className="rounded-full border border-[#E4DDD2] bg-[#FFFDF9] px-3 py-1 text-xs font-medium text-[#46554B] transition-colors hover:border-[#C07A84] hover:bg-[#FAF1F2] hover:text-[#8E4855]"
                >
                  {em}
                </Link>
              ))}
            </div>

            {/* Primary Save / Bouquet Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => toggleFavorite(flower.slug)}
                aria-pressed={fav}
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-all cursor-pointer ${
                  fav
                    ? "border-[#C07A84] bg-[#F4DCE0] text-[#823845] shadow-sm"
                    : "border-[#D8CFC2] bg-[#FFFDF9] text-[#1F3026] hover:border-[#C07A84]"
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${
                    fav ? "fill-[#C07A84] text-[#823845]" : "text-[#C07A84]"
                  }`}
                />
                <span>{fav ? "Saved to Favorites" : "Save to Favorites"}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleBouquetFlower(flower.slug)}
                aria-pressed={inBouquet}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] transition-all cursor-pointer ${
                  inBouquet
                    ? "bg-[#6F8268] text-[#FAF7F2]"
                    : "bg-[#1F3026] text-[#FAF7F2] hover:bg-[#2F4638]"
                }`}
              >
                {inBouquet ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                <span>
                  {inBouquet ? "Included in Your Bouquet" : "Add to Your Bouquet"}
                </span>
              </button>

              {inBouquet && (
                <Link
                  href="/bouquet"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8E4855] hover:underline"
                >
                  <Flower2 className="h-3.5 w-3.5" />
                  <span>Open Bouquet Studio</span>
                </Link>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <BotanicalDivider label="Romantic Symbolism & Poetry" />

      {/* C. ROMANTIC DESCRIPTION (POETIC INTERPRETATION) */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-[30px] border border-[#E4DDD2] bg-[#FFFDF9] p-8 shadow-xs sm:p-11">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C07A84]">
                Original Poetic Interpretation
              </span>
              <InteractiveBreezeFlower
                flower={{
                  id: `profile-${flower.slug}`,
                  name: flower.commonName,
                  whisper: flower.primaryMeaning,
                  petalColor: flower.accentColor,
                  centerColor: "#F2D28B",
                  stemHeight: 54,
                }}
              />
            </div>
            <h2 className="font-serif-display mt-2 text-3xl font-semibold text-[#1F3026] sm:text-4xl">
              A Romantic Portrait of the {flower.commonName}
            </h2>
            <p className="font-serif-display mt-5 text-xl leading-[1.7] text-[#334137] sm:text-[1.35rem]">
              {flower.romanticDescription}
            </p>
          </div>
        </Reveal>
      </section>

      {/* B. ROMANTIC MEANING (IN LOVE, EMOTION, GIFTING, ARCHETYPE) */}
      <section className="mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8A9B83]">
                Floriography &amp; Heart Language
              </p>
              <h2 className="font-serif-display mt-1 text-3xl font-semibold text-[#1F3026] sm:text-4xl">
                Romantic Meaning &amp; Emotional Language
              </h2>
            </div>
            <span className="rounded-full border border-[#DFC9CC] bg-[#FAF1F2] px-4 py-1.5 text-xs font-medium text-[#8E4855]">
              Archetype: {flower.romanticMeaning.loveArchetype}
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-[24px] border border-[#E4DDD2] bg-[#FFFDF9] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C07A84]">
                What It Represents in Love
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#3B493E]">
                {flower.romanticMeaning.inLove}
              </p>
            </div>
            <div className="rounded-[24px] border border-[#E4DDD2] bg-[#FFFDF9] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A9B83]">
                Emotion Communicated
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#3B493E]">
                {flower.romanticMeaning.emotionCommunicated}
              </p>
            </div>
            <div className="rounded-[24px] border border-[#E4DDD2] bg-[#FFFDF9] p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C7BA6]">
                Meaning When Gifted
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#3B493E]">
                {flower.romanticMeaning.whenGifted}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <BotanicalDivider label="Science & Heritage" />

      {/* D. BOTANICAL FACTS & E. HISTORY AND CULTURAL SIGNIFICANCE */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Botanical Facts */}
          <Reveal className="lg:col-span-6">
            <div className="h-full rounded-[28px] border border-[#D7E0D4] bg-[#FFFDF9] p-7 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#5D7057]">
                <Microscope className="h-4.5 w-4.5" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                  Scientifically Established Botany
                </span>
              </div>
              <h2 className="font-serif-display mt-2 text-3xl font-semibold text-[#1F3026]">
                Botanical Facts &amp; Anatomy
              </h2>

              <dl className="mt-6 space-y-4 text-sm leading-relaxed text-[#3B493E]">
                <div>
                  <dt className="font-semibold text-[#1F3026]">
                    Physical Appearance
                  </dt>
                  <dd className="mt-0.5 text-[#4C5B4E]">
                    {flower.botanicalFacts.appearance}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1F3026]">
                    Petal &amp; Floral Structure
                  </dt>
                  <dd className="mt-0.5 text-[#4C5B4E]">
                    {flower.botanicalFacts.petalStructure}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1F3026]">Fragrance</dt>
                  <dd className="mt-0.5 text-[#4C5B4E]">
                    {flower.botanicalFacts.fragrance}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1F3026]">
                    Growth Habits
                  </dt>
                  <dd className="mt-0.5 text-[#4C5B4E]">
                    {flower.botanicalFacts.growthHabits}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1F3026]">
                    Pollination Biology
                  </dt>
                  <dd className="mt-0.5 text-[#4C5B4E]">
                    {flower.botanicalFacts.pollination}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1F3026]">Lifespan</dt>
                  <dd className="mt-0.5 text-[#4C5B4E]">
                    {flower.botanicalFacts.lifespan}
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#E4ECE1] bg-[#F5F8F4] p-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4E6449]">
                    Distinctive Botanical Trait
                  </dt>
                  <dd className="mt-1 text-sm text-[#344437]">
                    {flower.botanicalFacts.specialCharacteristics}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* History and Cultural Significance */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="h-full rounded-[28px] border border-[#E4DDD2] bg-[#F4EFE6]/75 p-7 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#8E4855]">
                <Compass className="h-4.5 w-4.5" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                  Traditional Symbolism &amp; Folklore
                </span>
              </div>
              <h2 className="font-serif-display mt-2 text-3xl font-semibold text-[#1F3026]">
                History &amp; Cultural Significance
              </h2>

              <dl className="mt-6 space-y-4 text-sm leading-relaxed text-[#3B493E]">
                <div>
                  <dt className="font-semibold text-[#1F3026]">
                    Geographic Origin
                  </dt>
                  <dd className="mt-0.5 text-[#4C5B4E]">
                    {flower.historyAndCulture.origin}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1F3026]">
                    Historical Importance
                  </dt>
                  <dd className="mt-0.5 text-[#4C5B4E]">
                    {flower.historyAndCulture.historicalImportance}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1F3026]">
                    Cultural Associations
                  </dt>
                  <dd className="mt-0.5 text-[#4C5B4E]">
                    {flower.historyAndCulture.culturalAssociations}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1F3026]">
                    Myths, Legends &amp; Folklore
                  </dt>
                  <dd className="mt-0.5 text-[#4C5B4E]">
                    {flower.historyAndCulture.folklore}
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#E6D6D9] bg-[#FFFDF9] p-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E4855]">
                    How Symbolism Differs Across Cultures
                  </dt>
                  <dd className="mt-1 text-sm text-[#3B493E]">
                    {flower.historyAndCulture.crossCulturalSymbolism}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* F. INTERESTING FACTS & G. WHEN TO GIFT */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interesting Facts */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-[28px] border border-[#E4DDD2] bg-[#FFFDF9] p-7 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A9B83]">
                Curiosities &amp; Field Notes
              </p>
              <h2 className="font-serif-display mt-1 text-3xl font-semibold text-[#1F3026]">
                Fascinating Botanical Facts
              </h2>
              <ol className="mt-6 space-y-4">
                {flower.interestingFacts.map((fact, idx) => (
                  <li
                    key={idx}
                    className="flex gap-4 rounded-2xl border border-[#EFE7DC] bg-[#FAF7F2] p-4"
                  >
                    <span className="font-serif-display flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFE7DC] text-sm font-semibold text-[#1F3026]">
                      {idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#3B493E]">
                      {fact}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* When to Gift This Flower */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-[#E7D4D8] bg-[#FAF1F2]/75 p-7 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-[#8E4855]">
                  <Gift className="h-4.5 w-4.5" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                    Thoughtful Floristry
                  </span>
                </div>
                <h2 className="font-serif-display mt-1 text-3xl font-semibold text-[#1F3026]">
                  When to Gift This Flower
                </h2>

                <div className="mt-5 flex flex-wrap gap-2">
                  {flower.giftingGuide.occasions.map((occasion) => (
                    <span
                      key={occasion}
                      className="rounded-full border border-[#E1C4CA] bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-medium text-[#7D3A47]"
                    >
                      {occasion}
                    </span>
                  ))}
                </div>

                <p className="mt-6 text-sm leading-relaxed text-[#46554B]">
                  {flower.giftingGuide.summary}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E6CFD4] pt-5">
                <button
                  type="button"
                  onClick={() => toggleBouquetFlower(flower.slug)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F3026] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#2F4638] cursor-pointer"
                >
                  <Flower2 className="h-3.5 w-3.5 text-[#E9C5CB]" />
                  <span>
                    {inBouquet
                      ? "Included in Your Bouquet"
                      : `Include ${flower.commonName} in Your Bouquet`}
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* H. ORIGINAL QUOTE FOR THE FLOWER */}
      <section className="mx-auto mt-14 max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-[#E4DDD2] bg-[#1F3026] px-7 py-12 text-center text-[#FAF7F2] shadow-lg sm:px-14">
            <Quote
              aria-hidden="true"
              className="mx-auto mb-4 h-7 w-7 text-[#E9C5CB]/70"
            />
            <blockquote className="font-script-hand text-3xl leading-relaxed text-[#F7ECEE] sm:text-4xl">
              “{flower.quote}”
            </blockquote>
            <p className="mt-5 text-[11px] uppercase tracking-[0.26em] text-[#B8C5B4]">
              Original Verse · {flower.commonName} ({flower.scientificName})
            </p>
          </div>
        </Reveal>
      </section>

      {/* SOURCES & METHODOLOGY FOOTER NOTE */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E4DDD2] bg-[#FFFDF9] p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6F8268]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Botanical &amp; Floriography References</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#5C6B5F]">
            Scientific taxonomy, morphology, and pollination notes draw upon established horticultural scholarship, separated cleanly from historical folklore, cultural symbolism, and our original poetic prose:
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {flower.sources.map((src) => (
              <li
                key={src}
                className="rounded-full bg-[#F4EFE6] px-3 py-1 text-xs text-[#46554B]"
              >
                {src}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PREVIOUS / NEXT FLOWER NAVIGATION */}
      <section className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href={`/flowers/${prevFlower.slug}`}
            className="group flex items-center gap-4 rounded-2xl border border-[#E4DDD2] bg-[#FFFDF9] p-4 transition-colors hover:border-[#C07A84]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#8A9B83] transition-transform group-hover:-translate-x-1" />
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={prevFlower.imageUrl}
                alt={prevFlower.commonName}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#78867A]">
                Previous Plate
              </span>
              <p className="font-serif-display truncate text-lg font-semibold text-[#1F3026]">
                {prevFlower.commonName}
              </p>
            </div>
          </Link>

          <Link
            href={`/flowers/${nextFlower.slug}`}
            className="group flex items-center justify-end gap-4 rounded-2xl border border-[#E4DDD2] bg-[#FFFDF9] p-4 text-right transition-colors hover:border-[#C07A84]"
          >
            <div className="min-w-0">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#78867A]">
                Next Plate
              </span>
              <p className="font-serif-display truncate text-lg font-semibold text-[#1F3026]">
                {nextFlower.commonName}
              </p>
            </div>
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={nextFlower.imageUrl}
                alt={nextFlower.commonName}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#8A9B83] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* RELATED FLOWERS */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8A9B83]">
              Kindred Spirits in the Garden
            </p>
            <h2 className="font-serif-display mt-1 text-3xl font-semibold text-[#1F3026]">
              Companion Blooms
            </h2>
          </div>
          <Link
            href="/explore"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E4855] hover:underline"
          >
            Browse All 50
          </Link>
        </div>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedFlowers.map((rel) => (
            <FlowerCard key={rel.slug} flower={rel} />
          ))}
        </div>
      </section>
    </article>
  );
}
