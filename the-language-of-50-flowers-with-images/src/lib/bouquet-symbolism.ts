import type { EmotionKey, FlowerRecord } from "@/types/flower";

export interface CombinedBouquetAnalysis {
  topEmotions: { emotion: EmotionKey; count: number }[];
  paletteColors: string[];
  occasions: string[];
  headline: string;
  narrative: string;
  ribbonWhisper: string;
}

export function analyzeBouquetSymbolism(
  flowers: FlowerRecord[]
): CombinedBouquetAnalysis | null {
  if (flowers.length === 0) return null;

  const emotionCounts = new Map<EmotionKey, number>();
  const colorSet = new Set<string>();
  const occasionCounts = new Map<string, number>();

  for (const flower of flowers) {
    for (const em of flower.emotions) {
      emotionCounts.set(em, (emotionCounts.get(em) ?? 0) + 1);
    }
    for (const c of flower.typicalColors.slice(0, 2)) {
      colorSet.add(c);
    }
    for (const occ of flower.giftingGuide.occasions) {
      occasionCounts.set(occ, (occasionCounts.get(occ) ?? 0) + 1);
    }
  }

  const topEmotions = Array.from(emotionCounts.entries())
    .map(([emotion, count]) => ({ emotion, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  const occasions = Array.from(occasionCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([o]) => o);

  const primaryEmotion = topEmotions[0]?.emotion ?? "True Love";
  const secondaryEmotion = topEmotions[1]?.emotion;

  const namesList =
    flowers.length === 1
      ? flowers[0].commonName
      : flowers.length === 2
      ? `${flowers[0].commonName} and ${flowers[1].commonName}`
      : `${flowers
          .slice(0, -1)
          .map((f) => f.commonName)
          .join(", ")}, and ${flowers[flowers.length - 1].commonName}`;

  const headline = secondaryEmotion
    ? `A Bouquet of ${primaryEmotion} & ${secondaryEmotion}`
    : `A Single-Hearted Tribute of ${primaryEmotion}`;

  const stemStories = flowers
    .map((f) => `${f.commonName} brings ${f.primaryMeaning.toLowerCase()}`)
    .join("; ");

  const narrative =
    flowers.length === 1
      ? `Standing alone in quiet clarity, ${flowers[0].commonName} speaks without distraction: ${flowers[0].romanticMeaning.whenGifted}`
      : `Gathered together into one ribbon-tied message, ${namesList} weave a layered conversation of the heart. ${stemStories}. Taken as one bouquet, these blooms communicate ${topEmotions
          .slice(0, 3)
          .map((e) => e.emotion.toLowerCase())
          .join(", ")}—an honest portrait of devotion crafted stem by stem.`;

  const ribbonWhisper =
    flowers.length === 1
      ? flowers[0].quote
      : `“Each stem holds its own truth; together they say what no single blossom could carry alone.”`;

  return {
    topEmotions,
    paletteColors: Array.from(colorSet).slice(0, 6),
    occasions,
    headline,
    narrative,
    ribbonWhisper,
  };
}
