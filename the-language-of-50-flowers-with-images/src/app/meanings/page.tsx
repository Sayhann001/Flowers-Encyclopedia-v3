import type { Metadata } from "next";
import { MeaningFinderClient } from "@/components/MeaningFinderClient";
import { getCatalogFlowers } from "@/lib/flower-catalog";

export const metadata: Metadata = {
  title: "Flower Meaning Finder",
  description:
    "Select an emotion—True Love, Passion, Loyalty, Friendship, Gratitude, Innocence, Hope, Remembrance, Longing, New Beginnings, Admiration, or Peace—to discover its flowers.",
};

export default function MeaningsPage() {
  return <MeaningFinderClient flowers={getCatalogFlowers()} />;
}
