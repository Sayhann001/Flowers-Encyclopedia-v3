import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Microscope, Sparkles } from "lucide-react";
import { getCatalogFlowers } from "@/lib/flower-catalog";
import { BotanicalDivider } from "@/components/animations/BotanicalEffects";

export const metadata: Metadata = {
  title: "About This Garden",
  description:
    "Learn how The Language of 50 Flowers balances verified botany with historical floriography, cross-cultural traditions, and original romantic prose.",
};

export default function AboutGardenPage() {
  const allFlowers = getCatalogFlowers();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Intro Banner */}
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8A9B83]">
            Manifesto &amp; Botanical Scholarship
          </p>
          <h1 className="font-serif-display mt-3 text-4xl font-semibold leading-tight text-[#1F3026] sm:text-5xl lg:text-6xl">
            About This Garden
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#3B493E]">
            <strong>The Language of 50 Flowers</strong> was cultivated as a tranquil sanctuary between botanical science and human emotion—part digital herbarium, part romantic anthology.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#4C5B4E]">
            In every profile, we hold fast to one guiding promise: beauty feels richest when rooted in truth. Rather than blurring myth with biology, each bloom clearly distinguishes established plant science from cultural heritage, contemporary symbolism, and original poetic verse.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[32px] border border-[#E4DDD2] bg-[#FFFDF9] p-3 shadow-sm">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px]">
              <Image
                src="/images/garden-editorial.jpg"
                alt="Antique leather botanical notebook accompanied by pressed flowers and fresh roses"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <BotanicalDivider label="Four Layers of Truth" />

      {/* Four Pillar Distinction Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[26px] border border-[#D7E0D4] bg-[#FFFDF9] p-7">
          <div className="flex items-center gap-2 text-[#5D7057]">
            <Microscope className="h-4.5 w-4.5" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
              1 · Botanical Science
            </span>
          </div>
          <h2 className="font-serif-display mt-2 text-2xl font-semibold text-[#1F3026]">
            Scientifically Established Facts
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#46554B]">
            Accepted binomial taxonomy, plant families, native biogeography, floral structures (tepals vs. bracts vs. spathes), pigment chemistry, thermogenesis, and pollinator relationships are verified against major botanical databases—and we never invent medicinal claims.
          </p>
        </div>

        <div className="rounded-[26px] border border-[#E4DDD2] bg-[#F4EFE6]/70 p-7">
          <div className="flex items-center gap-2 text-[#8E4855]">
            <Compass className="h-4.5 w-4.5" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
              2 · Cultural &amp; Historical Heritage
            </span>
          </div>
          <h2 className="font-serif-display mt-2 text-2xl font-semibold text-[#1F3026]">
            Traditional Folklore Across Cultures
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#46554B]">
            From Ottoman *Lâle* tulips and Mexican *cempasúchil* marigolds to Japanese *Hanakotoba* and Victorian *Le Langage des Fleurs*, symbolism shifts meaningfully across geography—such as chrysanthemums honoring joy in East Asia yet grave remembrance in parts of Europe.
          </p>
        </div>

        <div className="rounded-[26px] border border-[#E7D4D8] bg-[#FAF1F2]/70 p-7">
          <div className="flex items-center gap-2 text-[#9E5662]">
            <Sparkles className="h-4.5 w-4.5" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
              3 · Contemporary Floriography
            </span>
          </div>
          <h2 className="font-serif-display mt-2 text-2xl font-semibold text-[#1F3026]">
            Modern Popular Flower Meanings
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#46554B]">
            Where 19th-century handbooks occasionally attached playful warnings (like yellow roses symbolizing jealousy or hydrangeas signaling vanity), contemporary floral gifting transforms these blossoms into emblems of warm friendship, gratitude, and understanding.
          </p>
        </div>

        <div className="rounded-[26px] border border-[#DFD8EB] bg-[#F7F4FB]/80 p-7">
          <div className="flex items-center gap-2 text-[#695685]">
            <BookOpen className="h-4.5 w-4.5" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
              4 · Original Poetic Prose
            </span>
          </div>
          <h2 className="font-serif-display mt-2 text-2xl font-semibold text-[#1F3026]">
            Lyrical Interpretations &amp; Quotes
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#46554B]">
            Every romantic paragraph and calligraphic quote on this site is an original literary reflection written specifically for that flower’s real physical traits—honoring its bloom cycle, scent, and quiet presence.
          </p>
        </div>
      </div>

      {/* Primary Reference Bibliography */}
      <section className="mt-14 rounded-[30px] border border-[#E4DDD2] bg-[#FFFDF9] p-7 sm:p-9">
        <h2 className="font-serif-display text-3xl font-semibold text-[#1F3026]">
          Principal Botanical &amp; Historical References
        </h2>
        <ul className="mt-4 grid gap-3 text-sm text-[#46554B] sm:grid-cols-2">
          <li className="rounded-xl bg-[#FAF7F2] px-4 py-3">
            <strong>Royal Botanic Gardens, Kew</strong> — Plants of the World Online (POWO) accepted binomials, native distributions, and plant families.
          </li>
          <li className="rounded-xl bg-[#FAF7F2] px-4 py-3">
            <strong>Missouri Botanical Garden</strong> — Plant Finder horticultural habits, bloom seasons, and morphological notes.
          </li>
          <li className="rounded-xl bg-[#FAF7F2] px-4 py-3">
            <strong>Royal Horticultural Society (RHS)</strong> — Botanical cultivars, soil pH chemistry, and cultivation heritage.
          </li>
          <li className="rounded-xl bg-[#FAF7F2] px-4 py-3">
            <strong>Beverly Seaton</strong> — <em>The Language of Flowers: A History</em> (scholarly study of 19th-century European &amp; American floriography).
          </li>
        </ul>
      </section>

      <BotanicalDivider label="Complete Herbarium Directory" />

      {/* Complete 50-Flower Directory */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8A9B83]">
              Index Plates 01 — 50
            </p>
            <h2 className="font-serif-display mt-1 text-3xl font-semibold text-[#1F3026]">
              All Fifty Flowers in Our Collection
            </h2>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8E4855] hover:underline"
          >
            <span>Open Visual Gallery</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {allFlowers.map((flower) => (
            <Link
              key={flower.slug}
              href={`/flowers/${flower.slug}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#E4DDD2] bg-[#FFFDF9] px-4 py-3 transition-all hover:border-[#C07A84] hover:bg-[#FAF1F2]/50"
            >
              <div className="min-w-0">
                <p className="font-serif-display truncate text-lg font-semibold text-[#1F3026]">
                  <span className="mr-2 text-xs font-normal text-[#8A9B83]">
                    {String(flower.orderIndex).padStart(2, "0")}.
                  </span>
                  {flower.commonName}
                </p>
                <p className="truncate text-xs italic text-[#6F8268]">
                  {flower.scientificName}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#F4EFE6] px-2.5 py-0.5 text-[10px] font-medium text-[#46554B]">
                {flower.family}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
