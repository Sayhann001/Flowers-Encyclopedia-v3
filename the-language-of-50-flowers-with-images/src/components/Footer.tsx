"use client";

import React from "react";
import Link from "next/link";
import { Flower2, Heart, Shuffle } from "lucide-react";
import { useGarden } from "@/context/GardenContext";

export function Footer() {
  const { surpriseMe } = useGarden();

  return (
    <footer className="border-t border-[#E4DDD2] bg-[#F4EFE6] text-[#3B493E]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Poetic Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFC9CC] bg-[#FFFDF9] text-[#C07A84]">
                <Flower2 className="h-4.5 w-4.5" strokeWidth={1.6} />
              </span>
              <span className="font-serif-display text-2xl font-semibold text-[#1F3026]">
                The Language of 50 Flowers
              </span>
            </div>
            <p className="font-script-hand mt-5 text-2xl leading-relaxed text-[#8E4E59]">
              “Where botanical science meets the tender poetry of what the heart longs to say.”
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C6B5F]">
              A curated romantic digital herbarium uniting verified plant taxonomy, cross-cultural floriography, and original lyrical reflections across fifty extraordinary blooms.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6F8268]">
              Wander the Garden
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#1F3026] transition-colors">
                  Home Sanctuary
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-[#1F3026] transition-colors">
                  Explore 50 Flowers
                </Link>
              </li>
              <li>
                <Link href="/meanings" className="hover:text-[#1F3026] transition-colors">
                  Flower Meanings
                </Link>
              </li>
              <li>
                <Link href="/bouquet" className="hover:text-[#1F3026] transition-colors">
                  Build a Bouquet
                </Link>
              </li>
              <li>
                <Link href="/flower-of-the-day" className="hover:text-[#1F3026] transition-colors">
                  Flower of the Day
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#1F3026] transition-colors">
                  About This Garden
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Emotions & Discovery */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#6F8268]">
              Explore by Emotion
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "True Love",
                "Passion",
                "Loyalty",
                "Hope",
                "Remembrance",
                "Longing",
                "Peace",
                "New Beginnings",
              ].map((emotion) => (
                <Link
                  key={emotion}
                  href={`/meanings?emotion=${encodeURIComponent(emotion)}`}
                  className="rounded-full border border-[#D8CFC2] bg-[#FFFDF9] px-3 py-1 text-xs font-medium text-[#46554B] transition-colors hover:border-[#C07A84] hover:text-[#1F3026]"
                >
                  {emotion}
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => surpriseMe()}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#DFC9CC] bg-[#FFFDF9] px-4 py-2 text-xs font-medium text-[#8E4E59] transition-colors hover:border-[#C07A84] hover:bg-[#FAF1F2] cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Surprise Me with a Random Bloom</span>
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#DFD7CA] pt-7 text-xs text-[#6B796D] sm:flex-row">
          <p className="flex items-center gap-1.5">
            <span>Cultivated with botanical care & poetic precision</span>
            <Heart className="h-3 w-3 fill-[#C07A84] text-[#C07A84]" />
            <span>50 Verified Botanical Profiles</span>
          </p>
          <p>
            Botanical taxonomy informed by Kew POWO, Missouri Botanical Garden & RHS references.
          </p>
        </div>
      </div>
    </footer>
  );
}
