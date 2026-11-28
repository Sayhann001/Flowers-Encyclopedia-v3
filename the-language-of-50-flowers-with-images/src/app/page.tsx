import { HomeSections } from "@/components/HomeSections";
import {
  getCatalogFlowerOfTheDay,
  getCatalogFlowers,
} from "@/lib/flower-catalog";

export default function HomePage() {
  const allFlowers = getCatalogFlowers();
  return (
    <HomeSections
      allFlowers={allFlowers}
      featuredFlowers={allFlowers.filter((flower) => flower.featured).slice(0, 6)}
      flowerOfDay={getCatalogFlowerOfTheDay()}
    />
  );
}
