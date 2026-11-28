"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Flower2,
  Shuffle,
  Sparkles,
} from "lucide-react";
import type { FlowerRecord } from "@/types/flower";
import {
  BotanicalDivider,
  FloatingPetals,
  FloralCursorAura,
  InteractiveBreezeFlower,
  Reveal,
} from "@/components/animations/BotanicalEffects";
import { FlowerCard } from "@/components/FlowerCard";
import { ExploreGallery } from "@/components/ExploreGallery";
import { useGarden } from "@/context/GardenContext";

export function HomeSections({
  allFlowers,
  featuredFlowers,
  flowerOfDay,
}: {
  allFlowers: FlowerRecord[];
  featuredFlowers: FlowerRecord[];
  flowerOfDay: FlowerRecord;
}) {
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { surpriseMe } = useGarden();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["0%", "18%"]
  );
  const heroTextOpacity = useTransform(
    scrollYProgress,
    [0, 0.75],
    prefersReduced ? [1, 1] : [1, 0.25]
  );

  return (
    <div>
      {/* A. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-[#1F3026] text-[#FAF7F2]"
      >
        {/* Slow Parallax Garden Backdrop */}
        <motion.div
          style={{ y: parallaxY }}
          className="absolute inset-0 -top-10 -bottom-10"
        >
          <Image
            src="/images/hero-garden.jpg"
            alt="Romantic botanical garden at golden dawn filled with blush roses, peonies, lavender, cherry blossoms, and wisteria"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[0.82]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A2820]/68 via-[#1F3026]/50 to-[#1A2820]/78" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,247,242,0.06)_0%,rgba(22,36,28,0.52)_78%)]" />
        </motion.div>

        {/* Subtle Desktop Cursor Aura & Drifting Petals */}
        <FloralCursorAura />
        <FloatingPetals />

        {/* Central Editorial Copy */}
        <motion.div
          style={{ opacity: heroTextOpacity }}
          className="relative z-20 mx-auto max-w-4xl px-5 py-20 text-center sm:px-8"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/30 bg-[#1F3026]/45 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F4DCE0] backdrop-blur-md"
          >
            <Sparkles className="h-3 w-3 text-[#E9C5CB]" />
            <span>A Living Digital Botanical Herbarium</span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="font-serif-display mt-7 text-5xl font-semibold leading-[1.06] tracking-tight text-[#FAF7F2] drop-shadow-sm sm:text-6xl lg:text-[4.65rem]"
          >
            Every Flower Has a Story to Tell.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#EFEAE1] sm:text-lg"
          >
            Discover the beauty, meaning, science, and poetry behind 50 extraordinary flowers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.38 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#explore-garden"
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1F3026] shadow-lg transition-all hover:bg-[#F4DCE0] hover:text-[#1F3026]"
            >
              <span>Explore the Flowers</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>

            <Link
              href="/meanings"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/55 bg-[#1F3026]/40 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] backdrop-blur-md transition-all hover:border-[#F4DCE0] hover:bg-[#FAF7F2]/15"
            >
              <span>Discover Their Meanings</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>

          {/* Interactive Clickable Breeze Blooms */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.65 }}
            className="mt-12 flex flex-col items-center"
          >
            <p className="mb-2 text-[10px] uppercase tracking-[0.26em] text-[#E9DFD2]/80">
              Touch a blossom to hear its secret
            </p>
            <div className="flex items-end justify-center gap-6 sm:gap-10">
              <InteractiveBreezeFlower
                variant="dark"
                flower={{
                  id: "hero-rose",
                  name: "Blush Rose",
                  whisper: "Tenderness spoken softly",
                  petalColor: "#E9C5CB",
                  centerColor: "#D8A488",
                  stemHeight: 58,
                }}
              />
              <InteractiveBreezeFlower
                variant="dark"
                flower={{
                  id: "hero-forget",
                  name: "Forget-Me-Not",
                  whisper: "Faithful memory across miles",
                  petalColor: "#A5C4DF",
                  centerColor: "#E9C46A",
                  stemHeight: 68,
                }}
              />
              <InteractiveBreezeFlower
                variant="dark"
                flower={{
                  id: "hero-lavender",
                  name: "Lavender Blossom",
                  whisper: "Serene peace in every breath",
                  petalColor: "#C5B4DA",
                  centerColor: "#FAF7F2",
                  stemHeight: 60,
                }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#poetic-intro"
          aria-label="Scroll down to enter the garden"
          animate={prefersReduced ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-[#FAF7F2]/80 hover:text-white"
        >
          <span>Scroll to Enter</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.a>
      </section>

      {/* B. POETIC INTRODUCTION SECTION */}
      <section
        id="poetic-intro"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg">
              <div className="overflow-hidden rounded-[32px] border border-[#E4DDD2] bg-[#FFFDF9] p-3 shadow-[0_24px_60px_-24px_rgba(31,48,38,0.18)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px]">
                  <Image
                    src="/images/garden-editorial.jpg"
                    alt="Vintage leather-bound botanical herbarium journal surrounded by fresh blush roses, lavender, baby's breath, and ranunculus"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-5 -right-3 hidden rounded-2xl border border-[#DFC9CC] bg-[#FFFDF9]/95 px-5 py-3.5 shadow-md backdrop-blur-sm sm:block">
                <p className="font-script-hand text-xl text-[#9E5662]">
                  Floriography &amp; Botany
                </p>
                <p className="text-[11px] text-[#5C6B5F]">
                  50 Verified Species · Worldwide Folklore
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8A9B83]">
              The Whispered Alphabet of Petals
            </p>
            <h2 className="font-serif-display mt-3 text-4xl font-semibold leading-[1.15] text-[#1F3026] sm:text-5xl">
              Long before inked letters, lovers spoke through roots, thorns, and scent.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#46554B]">
              <p>
                Across centuries—from Persian rose gardens and Kyoto cherry avenues to Victorian pressed-flower albums—human beings have trusted blossoms to carry what plain speech makes clumsy: longing, forgiveness, gratitude, grief, and unhurried devotion.
              </p>
              <p>
                Yet beneath every romantic symbol lives astonishing botanical engineering. A lotus warms its own core against dawn chill; a blue poppy binds rare mountain minerals to conjure cerulean silk; a forget-me-not shifts its golden eye once a bee has visited.
              </p>
              <p>
                This digital herbarium unites verified botanical science with honest cultural history and original poetic interpretation—carefully distinguishing living biology from folklore and romantic verse.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC2] bg-[#FFFDF9] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F3026] transition-colors hover:border-[#C07A84] hover:bg-[#FAF1F2]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#8A9B83]" />
                <span>About This Garden</span>
              </Link>
              <button
                type="button"
                onClick={() => surpriseMe()}
                className="inline-flex items-center gap-2 rounded-full bg-[#1F3026] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#2F4638] cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5 text-[#E9C5CB]" />
                <span>Surprise Me</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <BotanicalDivider label="Selected Signatures" />

      {/* C. FEATURED FLOWERS (6 EDITORIAL CARDS) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C07A84]">
              Editorial Herbarium Plates
            </p>
            <h2 className="font-serif-display mt-2 text-4xl font-semibold text-[#1F3026] sm:text-5xl">
              Six Signature Blooms
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4C5B4E]">
              Begin your journey with six iconic flowers spanning passionate crimson roses, tranquil Provençal lavender, and misty Himalayan peaks.
            </p>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8E4855] hover:text-[#1F3026]"
          >
            <span>View Full Index (50)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredFlowers.map((flower) => (
            <FlowerCard key={flower.slug} flower={flower} variant="featured" />
          ))}
        </div>
      </section>

      {/* FLOWER OF THE DAY & BOUQUET ATELIER SPOTLIGHT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[34px] border border-[#E4DDD2] bg-[#F4EFE6] shadow-[0_22px_50px_-24px_rgba(31,48,38,0.14)]">
            <div className="grid lg:grid-cols-12">
              {/* Flower of the Day Image */}
              <div className="relative min-h-[320px] lg:col-span-5">
                <Image
                  src={flowerOfDay.imageUrl}
                  alt={flowerOfDay.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F3026]/50 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-[#FAF7F2]/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1F3026] backdrop-blur-sm">
                  <Sparkles className="h-3 w-3 text-[#C07A84]" />
                  <span>Flower of the Day</span>
                </span>
              </div>

              {/* Flower of the Day Story + Interactive Actions */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8A9B83]">
                      Today’s Daily Botanical Muse
                    </p>
                    <span className="font-serif-display text-sm italic text-[#6F8268]">
                      {flowerOfDay.scientificName}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-2 text-4xl font-semibold text-[#1F3026] sm:text-5xl">
                    {flowerOfDay.commonName}
                  </h3>
                  <p className="mt-2 inline-block rounded-full border border-[#E5CCD0] bg-[#FAF1F2] px-3.5 py-1 text-xs font-medium text-[#8E4855]">
                    {flowerOfDay.primaryMeaning}
                  </p>

                  <p className="mt-5 text-base leading-relaxed text-[#3B493E]">
                    {flowerOfDay.romanticDescription}
                  </p>

                  <div className="mt-5 rounded-2xl border border-[#DFD7CA] bg-[#FFFDF9]/85 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6F8268]">
                      Botanical Curiosity
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#46554B]">
                      {flowerOfDay.interestingFacts[0]}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/flowers/${flowerOfDay.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1F3026] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#2E4537]"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/flower-of-the-day"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C9BA] bg-[#FFFDF9] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F3026] transition-colors hover:border-[#C07A84]"
                  >
                    <span>Open Daily Page</span>
                  </Link>
                  <Link
                    href="/bouquet"
                    className="inline-flex items-center gap-2 rounded-full border border-[#DFC9CC] bg-[#FAF1F2] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8E4855] transition-colors hover:bg-[#F4DCE0]"
                  >
                    <Flower2 className="h-3.5 w-3.5" />
                    <span>Build Your Bouquet</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <BotanicalDivider label="The Complete 50" />

      {/* D. EXPLORE ALL 50 FLOWERS */}
      <ExploreGallery id="explore-garden" flowers={allFlowers} />
    </div>
  );
}
