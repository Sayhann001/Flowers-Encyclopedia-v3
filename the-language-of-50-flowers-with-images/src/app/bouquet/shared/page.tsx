"use client";

import { useMemo, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Flower2, Sparkles } from "lucide-react";
import { analyzeBouquetSymbolism } from "@/lib/bouquet-symbolism";
import { decodeBouquetLink } from "@/lib/bouquet-link";
import { getCatalogFlowers } from "@/lib/flower-catalog";

function subscribeToLocation(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
}

export default function SharedBouquetPage() {
  const query = useSyncExternalStore(
    subscribeToLocation,
    () => new URLSearchParams(window.location.search).get("card"),
    () => null
  );
  const bouquet = query ? decodeBouquetLink(query) : null;
  const flowers = useMemo(() => {
    if (!bouquet) return [];
    const flowersBySlug = new Map(getCatalogFlowers().map((flower) => [flower.slug, flower]));
    return bouquet.flowerSlugs.flatMap((slug) => {
      const flower = flowersBySlug.get(slug);
      return flower ? [flower] : [];
    });
  }, [bouquet]);
  const analysis = flowers.length > 0 ? analyzeBouquetSymbolism(flowers) : null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/bouquet"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#6F8268] hover:text-[#1F3026]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Compose Another Bouquet</span>
      </Link>

      {query === null ? (
        <p className="mt-10 text-sm text-[#5C6B5F]">Opening your bouquet card…</p>
      ) : !bouquet || flowers.length === 0 ? (
        <div className="mt-10 rounded-[30px] border border-[#E4DDD2] bg-[#FFFDF9] p-8 text-center">
          <h1 className="font-serif-display text-4xl font-semibold text-[#1F3026]">
            This bouquet link is incomplete
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4C5B4E]">
            Create a new card from the bouquet atelier and share that full link.
          </p>
        </div>
      ) : (
        <div className="mt-6 rounded-[34px] border border-[#E4DDD2] bg-[#FFFDF9] p-7 shadow-sm sm:p-12">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC9CC] bg-[#FAF1F2] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E4855]">
              <Sparkles className="h-3 w-3" />
              <span>Shared Botanical Bouquet</span>
            </span>
            {bouquet.recipientNote && (
              <p className="font-script-hand mt-5 text-2xl text-[#8E4855]">{bouquet.recipientNote}</p>
            )}
            <h1 className="font-serif-display mt-2 text-4xl font-semibold text-[#1F3026] sm:text-5xl">
              {bouquet.title}
            </h1>
            {bouquet.dedication && (
              <blockquote className="mx-auto mt-5 max-w-2xl rounded-2xl border border-[#EFE7DC] bg-[#FAF7F2] px-6 py-4 text-base italic leading-relaxed text-[#3B493E]">
                “{bouquet.dedication}”
              </blockquote>
            )}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {flowers.map((flower) => (
              <Link
                key={flower.slug}
                href={`/flowers/${flower.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-[#E4DDD2] bg-[#FAF7F2] p-3.5 transition-all hover:border-[#C07A84] hover:bg-white"
              >
                <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-xl">
                  <Image src={flower.imageUrl} alt={flower.commonName} fill sizes="72px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-serif-display truncate text-xl font-semibold text-[#1F3026] group-hover:text-[#9E5662]">
                    {flower.commonName}
                  </h2>
                  <p className="font-serif-display truncate text-xs italic text-[#6F8268]">{flower.scientificName}</p>
                  <p className="mt-1 truncate text-[11px] text-[#5C6B5F]">{flower.primaryMeaning}</p>
                </div>
              </Link>
            ))}
          </div>

          {analysis && (
            <div className="mt-10 rounded-[26px] border border-[#E6D6D9] bg-[#F4EFE6]/70 p-6 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8E4855]">
                What These Blooms Speak Together
              </p>
              <h2 className="font-serif-display mt-1 text-3xl font-semibold text-[#1F3026]">{analysis.headline}</h2>
              <p className="mt-3 text-base leading-relaxed text-[#3B493E]">{analysis.narrative}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {analysis.topEmotions.map((item) => (
                  <span key={item.emotion} className="rounded-full border border-[#DFC9CC] bg-[#FFFDF9] px-3.5 py-1 text-xs font-medium text-[#8E4855]">
                    {item.emotion}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/bouquet" className="inline-flex items-center gap-2 rounded-full bg-[#1F3026] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[#2E4537]">
              <Flower2 className="h-4 w-4 text-[#E9C5CB]" />
              <span>Build Your Own Bouquet</span>
            </Link>
            <Link href="/explore" className="inline-flex items-center gap-2 rounded-full border border-[#D8CFC2] bg-[#FFFDF9] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F3026] hover:border-[#C07A84]">
              <span>Explore All 50 Flowers</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
