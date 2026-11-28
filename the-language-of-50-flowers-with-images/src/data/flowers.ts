import type { EmotionKey, FlowerSeedRecord } from "@/types/flower";
import { FLOWERS_PART_1 } from "./flowers-part1";
import { FLOWERS_PART_2 } from "./flowers-part2";
import { FLOWERS_PART_3 } from "./flowers-part3";

export const ALL_FLOWERS_SEED: FlowerSeedRecord[] = [
  ...FLOWERS_PART_1,
  ...FLOWERS_PART_2,
  ...FLOWERS_PART_3,
];

export interface EmotionGuideMeta {
  key: EmotionKey;
  subtitle: string;
  poeticEssay: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
}

export const EMOTION_GUIDES: Record<EmotionKey, EmotionGuideMeta> = {
  "True Love": {
    key: "True Love",
    subtitle: "Heartfelt devotion, deep commitment, and enduring tenderness",
    poeticEssay:
      "True love in the botanical world is rarely loud; it is found in spiral petals that unfold patiently, evergreen winter blooms, and bulbs that return faithfully every spring.",
    accentBg: "bg-[#F4DCE0]/60",
    accentBorder: "border-[#D9A7B0]",
    accentText: "text-[#8E4350]",
  },
  Passion: {
    key: "Passion",
    subtitle: "Ardent feeling, magnetic attraction, and sunlit vitality",
    poeticEssay:
      "From velvet crimson roses to dusk-breathing tuberose, these blooms carry warmth that deepens after twilight and refuses ordinary caution.",
    accentBg: "bg-[#F2D5D8]/65",
    accentBorder: "border-[#C97C84]",
    accentText: "text-[#7E313B]",
  },
  Loyalty: {
    key: "Loyalty",
    subtitle: "Unwavering fidelity across distance, winter, and decades",
    poeticEssay:
      "Loyalty blooms where roots run deep—sunflowers turning east every morning, alpine edelweiss braving thin mountain winds, and unfading globe amaranth.",
    accentBg: "bg-[#DCE4DA]/65",
    accentBorder: "border-[#99AE95]",
    accentText: "text-[#2E4838]",
  },
  Friendship: {
    key: "Friendship",
    subtitle: "Warm companionship, shared laughter, and unguarded trust",
    poeticEssay:
      "Friendship flowers wear open faces and honest hues—bright zinnias remembering an absent companion, joyful daisies, and sunny freesias named after a lifelong friend.",
    accentBg: "bg-[#F4EBDD]/80",
    accentBorder: "border-[#D7BA8B]",
    accentText: "text-[#6D5229]",
  },
  Gratitude: {
    key: "Gratitude",
    subtitle: "Quiet thankfulness for kindness, shelter, and patience",
    poeticEssay:
      "Sweet peas whispering thanks after evening visits, long-lasting clove-scented carnations, and hydrangeas shifting color with care given.",
    accentBg: "bg-[#F3E5DE]/75",
    accentBorder: "border-[#D7AA9A]",
    accentText: "text-[#784838]",
  },
  Innocence: {
    key: "Innocence",
    subtitle: "Pure sincerity, gentle wonder, and unadorned tenderness",
    poeticEssay:
      "White meadows of daisies, weightless baby's breath, and crisp morning snowdrops remind us how clarifying simplicity feels.",
    accentBg: "bg-[#F8F5EE]/90",
    accentBorder: "border-[#D9D1C3]",
    accentText: "text-[#4D5A4F]",
  },
  Hope: {
    key: "Hope",
    subtitle: "First heralds of spring, renewal, and unbreakable optimism",
    poeticEssay:
      "Snowdrops breaking frozen soil, golden daffodils waking bare orchards, and fire-forged protea crowns testify that light always returns.",
    accentBg: "bg-[#E2ECE1]/70",
    accentBorder: "border-[#98B496]",
    accentText: "text-[#2D4D3A]",
  },
  Remembrance: {
    key: "Remembrance",
    subtitle: "Cherished memory held faithfully across seasons and miles",
    poeticEssay:
      "Sky-blue forget-me-nots along quiet riverbanks, crimson field poppies, and guiding autumn marigolds preserve the faces and voices we refuse to lose.",
    accentBg: "bg-[#DFEAEE]/75",
    accentBorder: "border-[#96B4C4]",
    accentText: "text-[#2C4B5C]",
  },
  Longing: {
    key: "Longing",
    subtitle: "Tender yearning, anticipation, and bittersweet devotion",
    poeticEssay:
      "Some blossoms carry ache and wonder side by side: trembling windflower anemones, arching bleeding hearts, and rare mist-veiled blue poppies.",
    accentBg: "bg-[#E7E0EE]/75",
    accentBorder: "border-[#B4A3C8]",
    accentText: "text-[#4D3B68]",
  },
  "New Beginnings": {
    key: "New Beginnings",
    subtitle: "Fresh chapters, spring awakenings, and open horizons",
    poeticEssay:
      "Drifting cherry blossoms, dawn-opening morning glories, and sunlit plumeria celebrate thresholds crossed with hopeful hearts.",
    accentBg: "bg-[#F6E4E8]/70",
    accentBorder: "border-[#DDAEB9]",
    accentText: "text-[#7A3F4E]",
  },
  Admiration: {
    key: "Admiration",
    subtitle: "Reverence for poise, rarity, and luminous beauty",
    poeticEssay:
      "Winged orchids, velvety gardenias, ancient magnolias, and shimmering butterfly ranunculus honor singular grace.",
    accentBg: "bg-[#EDE5EC]/75",
    accentBorder: "border-[#C4B0C2]",
    accentText: "text-[#583C54]",
  },
  Peace: {
    key: "Peace",
    subtitle: "Tranquil sanctuary, unhurried breath, and serene harmony",
    poeticEssay:
      "Silvery Provençal lavender, pond-born lotus rising spotless, and feather-light autumn cosmos invite quiet rest into turbulent days.",
    accentBg: "bg-[#E2E9E5]/75",
    accentBorder: "border-[#A3B9AD]",
    accentText: "text-[#2E483C]",
  },
};
