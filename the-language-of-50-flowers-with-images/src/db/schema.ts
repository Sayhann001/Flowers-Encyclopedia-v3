import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";
import type {
  BotanicalFactsDetails,
  BotanicalType,
  EmotionKey,
  GiftingGuideDetails,
  HistoryAndCultureDetails,
  RomanticMeaningDetails,
  SeasonCategory,
} from "@/types/flower";

export const flowers = pgTable("flowers", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  orderIndex: integer("order_index").notNull(),
  commonName: text("common_name").notNull(),
  scientificName: text("scientific_name").notNull(),
  family: text("family").notNull(),
  nativeRegion: text("native_region").notNull(),
  floweringSeason: text("flowering_season").notNull(),
  seasonCategory: text("season_category").$type<SeasonCategory>().notNull(),
  botanicalType: text("botanical_type").$type<BotanicalType>().notNull(),
  typicalColors: jsonb("typical_colors").$type<string[]>().notNull(),
  primaryMeaning: text("primary_meaning").notNull(),
  emotions: jsonb("emotions").$type<EmotionKey[]>().notNull(),
  featured: boolean("featured").notNull().default(false),
  imageUrl: text("image_url").notNull(),
  imageAlt: text("image_alt").notNull(),
  accentColor: text("accent_color").notNull(),
  shortDescription: text("short_description").notNull(),
  romanticMeaning: jsonb("romantic_meaning")
    .$type<RomanticMeaningDetails>()
    .notNull(),
  romanticDescription: text("romantic_description").notNull(),
  botanicalFacts: jsonb("botanical_facts")
    .$type<BotanicalFactsDetails>()
    .notNull(),
  historyAndCulture: jsonb("history_and_culture")
    .$type<HistoryAndCultureDetails>()
    .notNull(),
  interestingFacts: jsonb("interesting_facts").$type<string[]>().notNull(),
  giftingGuide: jsonb("gifting_guide")
    .$type<GiftingGuideDetails>()
    .notNull(),
  quote: text("quote").notNull(),
  sources: jsonb("sources").$type<string[]>().notNull(),
});

export const bouquets = pgTable("bouquets", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  dedication: text("dedication"),
  recipientNote: text("recipient_note"),
  flowerSlugs: jsonb("flower_slugs").$type<string[]>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
