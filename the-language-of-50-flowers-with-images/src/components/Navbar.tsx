"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Flower2,
  Heart,
  Menu,
  Sparkles,
  X,
  Shuffle,
} from "lucide-react";
import { useGarden } from "@/context/GardenContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore 50 Flowers" },
  { href: "/meanings", label: "Flower Meanings" },
  { href: "/bouquet", label: "Build a Bouquet" },
  { href: "/flower-of-the-day", label: "Flower of the Day" },
  { href: "/about", label: "About This Garden" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    favorites,
    bouquetSlugs,
    setFavoritesDrawerOpen,
    surpriseMe,
    toastMessage,
  } = useGarden();

  const currentSlug = pathname.startsWith("/flowers/")
    ? pathname.replace("/flowers/", "").split("/")[0]
    : undefined;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E4DDD2]/90 bg-[#FAF7F2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Emblem */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C07A84] rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFC9CC] bg-[#FFFDF9] text-[#C07A84] shadow-sm transition-transform duration-500 group-hover:rotate-12">
              <Flower2 className="h-4.5 w-4.5" strokeWidth={1.6} />
            </span>
            <div className="leading-tight">
              <span className="font-serif-display block text-lg font-semibold tracking-tight text-[#1F3026] sm:text-xl">
                The Language of 50 Flowers
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.24em] text-[#78867A] sm:block">
                Romantic Botanical Herbarium
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 xl:flex"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium tracking-wide transition-colors ${
                    active
                      ? "bg-[#EFE7DC] text-[#1F3026]"
                      : "text-[#46554B] hover:bg-[#F4EFE6] hover:text-[#1F3026]"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {link.label}
                    {link.href === "/bouquet" && bouquetSlugs.length > 0 && (
                      <span className="inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#C07A84] px-1 text-[10px] font-semibold text-white">
                        {bouquetSlugs.length}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => surpriseMe(currentSlug)}
              className="hidden items-center gap-1.5 rounded-full border border-[#D9C7CB] bg-[#FFFDF9] px-3.5 py-2 text-xs font-medium tracking-wide text-[#8A4652] shadow-xs transition-all hover:border-[#C07A84] hover:bg-[#F9EFF1] sm:inline-flex cursor-pointer"
              title="Discover a random flower from the 50-flower archive"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Surprise Me</span>
            </button>

            <button
              type="button"
              onClick={() => setFavoritesDrawerOpen(true)}
              aria-label={`Open saved favorites (${favorites.length})`}
              className="relative inline-flex items-center gap-1.5 rounded-full border border-[#E4DDD2] bg-[#FFFDF9] px-3 py-2 text-xs font-medium text-[#1F3026] transition-all hover:border-[#C07A84] hover:bg-[#FAF1F2] cursor-pointer"
            >
              <Heart
                className={`h-3.5 w-3.5 transition-colors ${
                  favorites.length > 0
                    ? "fill-[#C07A84] text-[#C07A84]"
                    : "text-[#6F8268]"
                }`}
              />
              <span className="hidden sm:inline">Favorites</span>
              <span className="inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#F4EFE6] px-1 text-[11px] font-semibold text-[#1F3026]">
                {favorites.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-full border border-[#E4DDD2] bg-[#FFFDF9] p-2 text-[#1F3026] xl:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-[#E4DDD2] bg-[#FAF7F2] xl:hidden"
            >
              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col gap-1 px-4 py-4 sm:px-6"
              >
                {NAV_LINKS.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-[#EFE7DC] text-[#1F3026]"
                          : "text-[#46554B] hover:bg-[#F4EFE6]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {link.href === "/bouquet" && bouquetSlugs.length > 0 && (
                        <span className="rounded-full bg-[#C07A84] px-2 py-0.5 text-xs text-white">
                          {bouquetSlugs.length}
                        </span>
                      )}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    surpriseMe(currentSlug);
                  }}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-[#D9C7CB] bg-[#FFFDF9] px-4 py-2.5 text-sm font-medium text-[#8A4652] cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Surprise Me — Random Flower</span>
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Delicate Floral Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-[#DFC9CC] bg-[#1F3026]/95 px-4 py-2.5 text-xs font-medium tracking-wide text-[#FAF7F2] shadow-xl backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E9C5CB]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
