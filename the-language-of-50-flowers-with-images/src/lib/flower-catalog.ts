import { ALL_FLOWERS_SEED } from "@/data/flowers";
import type { FlowerRecord } from "@/types/flower";

export const CATALOG_FLOWERS: FlowerRecord[] = ALL_FLOWERS_SEED.map(
  (item, index) => ({ ...item, id: index + 1 })
);

export function getCatalogFlowers(): FlowerRecord[] {
  return CATALOG_FLOWERS;
}

export function getCatalogFlower(slug: string): FlowerRecord | null {
  return CATALOG_FLOWERS.find((flower) => flower.slug === slug) ?? null;
}

export function getCatalogFlowerOfTheDay(
  targetDate = new Date()
): FlowerRecord {
  const year = targetDate.getUTCFullYear();
  const month = targetDate.getUTCMonth() + 1;
  const day = targetDate.getUTCDate();
  const dayNumber = year * 372 + month * 31 + day;
  return CATALOG_FLOWERS[(dayNumber * 17 + 7) % CATALOG_FLOWERS.length];
}

export function getRelatedFlowers(
  current: FlowerRecord,
  allFlowers: FlowerRecord[],
  count = 3
): FlowerRecord[] {
  return allFlowers
    .filter((flower) => flower.slug !== current.slug)
    .map((candidate) => {
      let score = 0;
      for (const emotion of candidate.emotions) {
        if (current.emotions.includes(emotion)) score += 3;
      }
      if (candidate.family === current.family) score += 2;
      if (candidate.seasonCategory === current.seasonCategory) score += 1;
      return { candidate, score };
    })
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.candidate.orderIndex - right.candidate.orderIndex
    )
    .slice(0, count)
    .map((item) => item.candidate);
}
