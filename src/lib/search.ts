import { categoryOf, productHref, type Catalogue, type CatalogueProduct } from "@/data/gaming";

/** One search hit: a product, or a version of one (it opens the product page with that version picked) */
export type SearchHit = CatalogueProduct & { version?: string; href: string; categoryLabel: string };

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Everyday words for a category, so "mouse", "controller" or "headphones" find it (keyed by category slug) */
const CATEGORY_WORDS: Record<string, string> = {
  mice: "mouse",
  keyboards: "keyboard",
  headsets: "headset headphone headphones earphones",
  gamepads: "gamepad controller joystick",
  speakers: "speaker soundbar",
  "mice-pads": "mousepad mouse pad mat",
  combo: "combo keyboard mouse",
  "pc-components": "case fan cooler",
  "content-creation": "microphone webcam streaming",
};

/**
 * Products (and their versions) matching every word of `query`. A word matches a product's name, model,
 * series, tagline, category or tags, ignoring case, spaces and dashes ("k552", "K552-RGB" and "k 552" all
 * find K552-RGB). Exact model or name matches come first, then names starting with the query.
 */
export function searchCatalogue(catalogue: Catalogue, query: string): SearchHit[] {
  const words = query.toLowerCase().split(/\s+/).map(norm).filter(Boolean);
  if (!words.length) return [];
  const q = norm(query);

  const hits: { hit: SearchHit; rank: number }[] = [];
  for (const p of catalogue.products) {
    const categoryLabel = categoryOf(catalogue, p)?.label ?? p.category;
    const shared = [p.series, p.tagline, categoryLabel, CATEGORY_WORDS[p.category] ?? "", p.range === "office" ? "office" : "gaming", ...(p.tags ?? [])];
    const entries: SearchHit[] = [
      { ...p, href: productHref(p), categoryLabel },
      ...(p.versions ?? []).map((v) => ({
        ...p,
        name: v.name,
        model: v.label,
        version: v.label,
        image: v.image ?? p.image,
        href: productHref({ ...p, version: v.label }),
        categoryLabel,
      })),
    ];
    for (const e of entries) {
      const names = [e.name, e.model ?? ""].map(norm);
      const text = norm([e.name, e.model, ...shared].join(" "));
      if (!words.every((w) => text.includes(w))) continue;
      const rank = names.includes(q) ? 0 : names.some((n) => n.startsWith(q)) ? 1 : names.some((n) => n.includes(q)) ? 2 : 3;
      hits.push({ hit: e, rank });
    }
  }
  return hits.sort((a, b) => a.rank - b.rank).map((h) => h.hit);
}
