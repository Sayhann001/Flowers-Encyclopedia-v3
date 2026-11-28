import { asc, eq, sql } from "drizzle-orm";
import { db, isDatabaseConfigured } from "@/db";
import { bouquets, flowers } from "@/db/schema";
import { ALL_FLOWERS_SEED } from "@/data/flowers";
import {
  CATALOG_FLOWERS,
  getCatalogFlower,
  getCatalogFlowerOfTheDay,
  getCatalogFlowers,
  getRelatedFlowers,
} from "@/lib/flower-catalog";
import type { FlowerRecord, SavedBouquetRecord } from "@/types/flower";

export {
  getCatalogFlower,
  getCatalogFlowerOfTheDay,
  getCatalogFlowers,
  getRelatedFlowers,
};

const globalForFallback = globalThis as typeof globalThis & {
  __floriographyLocalBouquets?: Map<string, SavedBouquetRecord>;
};

const localBouquetStore =
  globalForFallback.__floriographyLocalBouquets ??
  new Map<string, SavedBouquetRecord>();

if (process.env.NODE_ENV !== "production") {
  globalForFallback.__floriographyLocalBouquets = localBouquetStore;
}

let seedPromise: Promise<void> | null = null;

export async function ensureFlowersSeeded(): Promise<void> {
  if (!isDatabaseConfigured) return;

  if (seedPromise) {
    return seedPromise;
  }

  seedPromise = (async () => {
    try {
      const [{ count }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(flowers);

      if (count >= ALL_FLOWERS_SEED.length) {
        return;
      }

      for (const item of ALL_FLOWERS_SEED) {
        await db
          .insert(flowers)
          .values({
            slug: item.slug,
            orderIndex: item.orderIndex,
            commonName: item.commonName,
            scientificName: item.scientificName,
            family: item.family,
            nativeRegion: item.nativeRegion,
            floweringSeason: item.floweringSeason,
            seasonCategory: item.seasonCategory,
            botanicalType: item.botanicalType,
            typicalColors: item.typicalColors,
            primaryMeaning: item.primaryMeaning,
            emotions: item.emotions,
            featured: item.featured,
            imageUrl: item.imageUrl,
            imageAlt: item.imageAlt,
            accentColor: item.accentColor,
            shortDescription: item.shortDescription,
            romanticMeaning: item.romanticMeaning,
            romanticDescription: item.romanticDescription,
            botanicalFacts: item.botanicalFacts,
            historyAndCulture: item.historyAndCulture,
            interestingFacts: item.interestingFacts,
            giftingGuide: item.giftingGuide,
            quote: item.quote,
            sources: item.sources,
          })
          .onConflictDoUpdate({
            target: flowers.slug,
            set: {
              orderIndex: item.orderIndex,
              commonName: item.commonName,
              scientificName: item.scientificName,
              family: item.family,
              nativeRegion: item.nativeRegion,
              floweringSeason: item.floweringSeason,
              seasonCategory: item.seasonCategory,
              botanicalType: item.botanicalType,
              typicalColors: item.typicalColors,
              primaryMeaning: item.primaryMeaning,
              emotions: item.emotions,
              featured: item.featured,
              imageUrl: item.imageUrl,
              imageAlt: item.imageAlt,
              accentColor: item.accentColor,
              shortDescription: item.shortDescription,
              romanticMeaning: item.romanticMeaning,
              romanticDescription: item.romanticDescription,
              botanicalFacts: item.botanicalFacts,
              historyAndCulture: item.historyAndCulture,
              interestingFacts: item.interestingFacts,
              giftingGuide: item.giftingGuide,
              quote: item.quote,
              sources: item.sources,
            },
          });
      }
    } catch (error) {
      seedPromise = null;
      throw error;
    }
  })();

  return seedPromise;
}

export async function getAllFlowers(): Promise<FlowerRecord[]> {
  if (!isDatabaseConfigured) return CATALOG_FLOWERS;

  try {
    await ensureFlowersSeeded();
    const rows = await db
      .select()
      .from(flowers)
      .orderBy(asc(flowers.orderIndex));
    return rows.length > 0 ? rows : CATALOG_FLOWERS;
  } catch {
    return CATALOG_FLOWERS;
  }
}

export async function getFeaturedFlowers(): Promise<FlowerRecord[]> {
  return (await getAllFlowers()).filter((flower) => flower.featured).slice(0, 6);
}

export async function getFlowerBySlug(
  slug: string
): Promise<FlowerRecord | null> {
  if (!isDatabaseConfigured) return getCatalogFlower(slug);

  try {
    await ensureFlowersSeeded();
    const [row] = await db
      .select()
      .from(flowers)
      .where(eq(flowers.slug, slug))
      .limit(1);
    return row ?? null;
  } catch {
    return getCatalogFlower(slug);
  }
}

export async function getFlowerOfTheDay(
  targetDate = new Date()
): Promise<FlowerRecord> {
  if (!isDatabaseConfigured) return getCatalogFlowerOfTheDay(targetDate);

  const all = await getAllFlowers();
  const year = targetDate.getUTCFullYear();
  const month = targetDate.getUTCMonth() + 1;
  const day = targetDate.getUTCDate();
  const dayNumber = year * 372 + month * 31 + day;
  return all[(dayNumber * 17 + 7) % all.length];
}

export async function createSavedBouquet(input: {
  title: string;
  dedication?: string;
  recipientNote?: string;
  flowerSlugs: string[];
}): Promise<SavedBouquetRecord> {
  const record: SavedBouquetRecord = {
    id: crypto.randomUUID().slice(0, 8),
    title: input.title.trim().slice(0, 120) || "Bespoke Botanical Bouquet",
    dedication: input.dedication?.trim().slice(0, 400) || null,
    recipientNote: input.recipientNote?.trim().slice(0, 200) || null,
    flowerSlugs: input.flowerSlugs.slice(0, 12),
    createdAt: new Date().toISOString(),
  };

  if (!isDatabaseConfigured) {
    localBouquetStore.set(record.id, record);
    return record;
  }

  try {
    const [created] = await db
      .insert(bouquets)
      .values({
        id: record.id,
        title: record.title,
        dedication: record.dedication,
        recipientNote: record.recipientNote,
        flowerSlugs: record.flowerSlugs,
      })
      .returning();

    return {
      ...record,
      createdAt: created.createdAt.toISOString(),
    };
  } catch {
    localBouquetStore.set(record.id, record);
    return record;
  }
}

export async function getSavedBouquetById(
  id: string
): Promise<SavedBouquetRecord | null> {
  if (!isDatabaseConfigured) return localBouquetStore.get(id) ?? null;

  try {
    const [row] = await db
      .select()
      .from(bouquets)
      .where(eq(bouquets.id, id))
      .limit(1);

    if (!row) return localBouquetStore.get(id) ?? null;
    return { ...row, createdAt: row.createdAt.toISOString() };
  } catch {
    return localBouquetStore.get(id) ?? null;
  }
}
