import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Cormorant_Garamond,
  La_Belle_Aurore,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { GardenProvider } from "@/context/GardenContext";
import { Navbar } from "@/components/Navbar";
import { FavoritesDrawer } from "@/components/FavoritesDrawer";
import { Footer } from "@/components/Footer";
import { getCatalogFlowers } from "@/lib/flower-catalog";
import { getShareOrigin } from "@/lib/site-url";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const laBelle = La_Belle_Aurore({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const publicSiteOrigin = getShareOrigin(process.env.PUBLIC_SITE_URL);

export const metadata: Metadata = {
  metadataBase: publicSiteOrigin ? new URL(publicSiteOrigin) : undefined,
  title: {
    default: "The Language of 50 Flowers — Romantic Botanical Encyclopedia",
    template: "%s | The Language of 50 Flowers",
  },
  description:
    "Discover the beauty, romantic meaning, botanical science, and cultural poetry behind 50 extraordinary flowers from around the world.",
  keywords: [
    "language of flowers",
    "floriography",
    "botanical encyclopedia",
    "flower meanings",
    "bouquet symbolism",
    "50 flowers",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${laBelle.variable}`}
    >
      <body className="min-h-screen bg-[#FAF7F2] text-[#1F3026] antialiased paper-grain selection:bg-[#F4DCE0] selection:text-[#1F3026]">
        <GardenProvider initialFlowers={getCatalogFlowers()}>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <FavoritesDrawer />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </GardenProvider>
      </body>
    </html>
  );
}
