import type { Metadata } from "next";
import { BouquetBuilderClient } from "@/components/BouquetBuilderClient";
import { getCatalogFlowers } from "@/lib/flower-catalog";
import { getShareOrigin } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Build Your Own Bouquet",
  description:
    "Compose a custom virtual bouquet from 50 botanical flowers and uncover the combined symbolic meaning of your arrangement.",
};

export default function BouquetPage() {
  return (
    <BouquetBuilderClient
      flowers={getCatalogFlowers()}
      publicSiteOrigin={getShareOrigin(process.env.PUBLIC_SITE_URL)}
    />
  );
}
