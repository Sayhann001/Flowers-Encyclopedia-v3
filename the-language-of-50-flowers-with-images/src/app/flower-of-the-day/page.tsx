import type { Metadata } from "next";
import { FlowerOfDayClient } from "@/components/FlowerOfDayClient";
import {
  getCatalogFlowerOfTheDay,
  getCatalogFlowers,
} from "@/lib/flower-catalog";

export const metadata: Metadata = {
  title: "Flower of the Day",
  description:
    "Discover today's featured botanical bloom—complete with its photograph, romantic symbolism, poetic story, and botanical curiosity.",
};

export default function FlowerOfDayPage() {
  return (
    <FlowerOfDayClient
      initialFlower={getCatalogFlowerOfTheDay()}
      allFlowers={getCatalogFlowers()}
      formattedDate={new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date())}
    />
  );
}
