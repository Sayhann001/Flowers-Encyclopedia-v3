import type { SavedBouquetRecord } from "@/types/flower";

const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function encodeBouquetLink(input: {
  title: string;
  dedication?: string;
  recipientNote?: string;
  flowerSlugs: string[];
}): string {
  const payload = {
    t: input.title.trim().slice(0, 120) || "Bespoke Botanical Bouquet",
    d: input.dedication?.trim().slice(0, 400) || undefined,
    r: input.recipientNote?.trim().slice(0, 200) || undefined,
    s: input.flowerSlugs.slice(0, 12),
  };
  return btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

export function decodeBouquetLink(value: string): SavedBouquetRecord | null {
  try {
    const normalized = value.replaceAll("-", "+").replaceAll("_", "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    const parsed = JSON.parse(decodeURIComponent(escape(atob(padded)))) as {
      t?: unknown;
      d?: unknown;
      r?: unknown;
      s?: unknown;
    };

    if (typeof parsed.t !== "string" || !Array.isArray(parsed.s)) return null;
    const flowerSlugs = parsed.s.filter(
      (slug): slug is string => typeof slug === "string" && validSlug.test(slug)
    );
    if (flowerSlugs.length === 0 || flowerSlugs.length > 12) return null;

    return {
      id: value,
      title: parsed.t.slice(0, 120) || "Bespoke Botanical Bouquet",
      dedication: typeof parsed.d === "string" ? parsed.d.slice(0, 400) : null,
      recipientNote: typeof parsed.r === "string" ? parsed.r.slice(0, 200) : null,
      flowerSlugs,
      createdAt: new Date(0).toISOString(),
    };
  } catch {
    return null;
  }
}
