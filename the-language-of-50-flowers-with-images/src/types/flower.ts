export const EMOTION_OPTIONS = [
  "True Love",
  "Passion",
  "Loyalty",
  "Friendship",
  "Gratitude",
  "Innocence",
  "Hope",
  "Remembrance",
  "Longing",
  "New Beginnings",
  "Admiration",
  "Peace",
] as const;

export type EmotionKey = (typeof EMOTION_OPTIONS)[number];

export const SEASON_CATEGORIES = [
  "Spring",
  "Summer",
  "Autumn",
  "Winter",
  "Year-Round",
] as const;

export type SeasonCategory = (typeof SEASON_CATEGORIES)[number];

export const BOTANICAL_TYPES = [
  "Perennial",
  "Annual",
  "Shrub & Tree",
  "Bulb & Tuber",
  "Vine & Climber",
] as const;

export type BotanicalType = (typeof BOTANICAL_TYPES)[number];

export interface RomanticMeaningDetails {
  inLove: string;
  emotionCommunicated: string;
  whenGifted: string;
  loveArchetype: string;
}

export interface BotanicalFactsDetails {
  appearance: string;
  petalStructure: string;
  fragrance: string;
  growthHabits: string;
  pollination: string;
  lifespan: string;
  specialCharacteristics: string;
}

export interface HistoryAndCultureDetails {
  origin: string;
  historicalImportance: string;
  culturalAssociations: string;
  folklore: string;
  crossCulturalSymbolism: string;
}

export interface GiftingGuideDetails {
  occasions: string[];
  summary: string;
}

export interface FlowerSeedRecord {
  slug: string;
  orderIndex: number;
  commonName: string;
  scientificName: string;
  family: string;
  nativeRegion: string;
  floweringSeason: string;
  seasonCategory: SeasonCategory;
  botanicalType: BotanicalType;
  typicalColors: string[];
  primaryMeaning: string;
  emotions: EmotionKey[];
  featured: boolean;
  imageUrl: string;
  imageAlt: string;
  accentColor: string;
  shortDescription: string;
  romanticMeaning: RomanticMeaningDetails;
  romanticDescription: string;
  botanicalFacts: BotanicalFactsDetails;
  historyAndCulture: HistoryAndCultureDetails;
  interestingFacts: string[];
  giftingGuide: GiftingGuideDetails;
  quote: string;
  sources: string[];
}

export interface FlowerRecord extends FlowerSeedRecord {
  id: number;
}

export interface SavedBouquetRecord {
  id: string;
  title: string;
  dedication: string | null;
  recipientNote: string | null;
  flowerSlugs: string[];
  createdAt: string;
}
