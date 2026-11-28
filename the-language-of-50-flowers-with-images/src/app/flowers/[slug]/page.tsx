import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FlowerProfileView } from "@/components/FlowerProfileView";
import {
  getCatalogFlower,
  getCatalogFlowers,
  getRelatedFlowers,
} from "@/lib/flower-catalog";

export function generateStaticParams() {
  return getCatalogFlowers().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const flower = getCatalogFlower(slug);
  if (!flower) return { title: "Flower Not Found" };

  return {
    title: `${flower.commonName} (${flower.scientificName}) — Meaning & Botany`,
    description: `${flower.primaryMeaning}. ${flower.shortDescription}`,
    openGraph: {
      title: `${flower.commonName} — The Language of 50 Flowers`,
      description: flower.shortDescription,
      images: [{ url: flower.imageUrl, alt: flower.imageAlt }],
    },
  };
}

export default async function FlowerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const flower = getCatalogFlower(slug);
  if (!flower) notFound();

  const allFlowers = getCatalogFlowers();
  const index = allFlowers.findIndex((item) => item.slug === flower.slug);

  return (
    <FlowerProfileView
      flower={flower}
      relatedFlowers={getRelatedFlowers(flower, allFlowers, 3)}
      prevFlower={allFlowers[(index - 1 + allFlowers.length) % allFlowers.length]}
      nextFlower={allFlowers[(index + 1) % allFlowers.length]}
    />
  );
}
