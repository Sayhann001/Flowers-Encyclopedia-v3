import type { Metadata } from "next";
import { ExploreGallery } from "@/components/ExploreGallery";
import { getCatalogFlowers } from "@/lib/flower-catalog";

export const metadata: Metadata = {
  title: "Explore All 50 Flowers",
  description:
    "Browse, search, and filter all 50 flowers by common name, scientific name, botanical category, flowering season, or romantic meaning.",
};

export default function ExplorePage() {
  return (
    <div className="pb-12 pt-4">
      <ExploreGallery flowers={getCatalogFlowers()} />
    </div>
  );
}
