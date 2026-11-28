"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Heart, Plus } from "lucide-react";
import type { FlowerRecord } from "@/types/flower";
import { useGarden } from "@/context/GardenContext";

export function FlowerCard({
  flower,
  variant = "gallery",
}: {
  flower: FlowerRecord;
  variant?: "featured" | "gallery";
}) {
  const { isFavorite, toggleFavorite, isInBouquet, toggleBouquetFlower } =
    useGarden();

  const fav = isFavorite(flower.slug);
  const inBouquet = isInBouquet(flower.slug);
  const plateNum = String(flower.orderIndex).padStart(2, "0");

  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[26px] border border-[#E4DDD2] bg-[#FFFDF9] shadow-[0_10px_30px_-15px_rgba(31,48,38,0.09)] transition-all duration-500 hover:border-[#D3B6BA]"
      style={{
        boxShadow: fav
          ? `0 14px 34px -14px ${flower.accentColor}55`
          : undefined,
      }}
    >
      {/* Subtle floral edge glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[26px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          boxShadow: `inset 0 0 0 1px ${flower.accentColor}55, 0 18px 42px -18px ${flower.accentColor}66`,
        }}
      />

      {/* Image Container */}
      <div
        className={`relative overflow-hidden bg-[#EFE7DC] ${
          variant === "featured" ? "aspect-[4/4.5]" : "aspect-[4/4.2]"
        }`}
      >
        <Link
          href={`/flowers/${flower.slug}`}
          className="relative block h-full w-full focus:outline-none"
          aria-label={`Explore ${flower.commonName}`}
        >
          <Image
            src={flower.imageUrl}
            alt={flower.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F3026]/40 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-45" />
        </Link>

        {/* Plate Badge */}
        <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full border border-white/50 bg-[#FAF7F2]/88 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#1F3026] backdrop-blur-sm">
          Plate {plateNum}
        </span>

        {/* Interactive Action Buttons */}
        <div className="absolute right-3.5 top-3.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleBouquetFlower(flower.slug)}
            aria-label={
              inBouquet
                ? `Remove ${flower.commonName} from bouquet`
                : `Add ${flower.commonName} to bouquet`
            }
            aria-pressed={inBouquet}
            title={inBouquet ? "In your bouquet" : "Add to your bouquet"}
            className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border backdrop-blur-md transition-all cursor-pointer ${
              inBouquet
                ? "border-[#6F8268] bg-[#1F3026] text-[#FAF7F2]"
                : "border-white/60 bg-[#FAF7F2]/90 text-[#3B493E] hover:border-[#6F8268] hover:bg-white"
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
            aria-label={
              fav
                ? `Remove ${flower.commonName} from favorites`
                : `Save ${flower.commonName} to favorites`
            }
            aria-pressed={fav}
            title={fav ? "Saved to favorites" : "Save to favorites"}
            className={`flex h-8.5 w-8.5 items-center justify-center rounded-full border backdrop-blur-md transition-all cursor-pointer ${
              fav
                ? "border-[#C07A84] bg-[#F4DCE0] text-[#9E4554]"
                : "border-white/60 bg-[#FAF7F2]/90 text-[#46554B] hover:border-[#C07A84] hover:bg-white"
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                fav ? "scale-110 fill-[#C07A84] text-[#9E4554]" : ""
              }`}
            />
          </button>
        </div>

        {/* Bottom Season Tag */}
        <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#1F3026]/70 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#FAF7F2] backdrop-blur-xs">
            {flower.seasonCategory} · {flower.botanicalType}
          </span>
        </div>
      </div>

      {/* Editorial Text Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-serif-display text-2xl font-semibold leading-tight text-[#1F3026] transition-colors group-hover:text-[#9E5662]">
              <Link href={`/flowers/${flower.slug}`}>{flower.commonName}</Link>
            </h3>
            <p className="font-serif-display mt-0.5 text-sm italic text-[#6F8268]">
              {flower.scientificName}
            </p>
          </div>
        </div>

        {/* Primary Symbolic Meaning Pill */}
        <div className="mt-3">
          <span className="inline-block rounded-full border border-[#EAD5D9] bg-[#FBF2F3] px-3 py-1 text-[11px] font-medium tracking-wide text-[#8E4855]">
            {flower.primaryMeaning}
          </span>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#4C5B4E]">
          {flower.shortDescription}
        </p>

        {/* Emotions subtle chips */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {flower.emotions.slice(0, 3).map((em) => (
            <span
              key={em}
              className="rounded-md bg-[#F4EFE6] px-2 py-0.5 text-[10px] font-medium tracking-wide text-[#5C6B5F]"
            >
              {em}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#EEE7DC] pt-4">
          <Link
            href={`/flowers/${flower.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F3026] transition-colors hover:text-[#9E5662]"
          >
            <span>Explore the Flower</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <span className="text-[11px] text-[#78867A]">{flower.family}</span>
        </div>
      </div>
    </motion.article>
  );
}
