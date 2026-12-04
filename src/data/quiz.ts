import type { Catalogue, CatalogueProduct } from "@/data/gaming";

/*
 * Find-your-gear quiz (Figma "PERFECT GEAR QUIZ", 3332:2269): four questions, then three products.
 * Products are matched on what the catalogue already has (category, range, filter tags, name and tagline),
 * so a new product in the CMS is picked up without extra quiz fields.
 */

export type Answer = { id: string; label: string; hint: string };
export type Question = { id: "category" | "use" | "priority" | "connection"; title: [string, string]; image: { src: string; w: number; h: number; left: number; top: number; opacity?: number }; answers: Answer[] };

export const QUIZ: Question[] = [
  {
    id: "category",
    title: ["WHAT ARE WE", "TUNING TODAY?"],
    image: { src: "/images/quiz/step-1.webp", w: 505, h: 465, left: 69, top: 171, opacity: 0.85 },
    answers: [
      { id: "mice", label: "MICE", hint: "Navigate with precision" },
      { id: "keyboards", label: "KEYBOARD", hint: "Type effortlessly" },
      { id: "headsets", label: "HEADSET", hint: "Swipe through your tasks with ease" },
    ],
  },
  {
    id: "use",
    title: ["WHERE DOES IT", "COME ALIVE?"],
    image: { src: "/images/quiz/step-2.webp", w: 480, h: 480, left: 80, top: 163 },
    answers: [
      { id: "gaming", label: "COMPETITIVE PLAY", hint: "Precision" },
      { id: "office", label: "EVERYDAY WORK", hint: "Effortless typing" },
      { id: "both", label: "A BIT OF BOTH", hint: "Task management" },
    ],
  },
  {
    id: "priority",
    title: ["WHAT MATTERS", "MOST TO YOU?"],
    image: { src: "/images/quiz/step-3.webp", w: 480, h: 480, left: 80, top: 163 },
    answers: [
      { id: "performance", label: "PERFORMANCE", hint: "Keep up with fast play" },
      { id: "comfort", label: "COMFORT", hint: "Make long sessions easier" },
      { id: "quiet", label: "LESS NOISE", hint: "More focus, less distraction" },
    ],
  },
  {
    id: "connection",
    title: ["HOW SHOULD IT", "CONNECT?"],
    image: { src: "/images/quiz/step-4.webp", w: 560, h: 560, left: 0, top: 160 },
    answers: [
      { id: "wireless", label: "WIRELESS FREEDOM", hint: "Keep your desk cable-free" },
      { id: "wired", label: "PLUG IN & PLAY", hint: "A reliable wired setup" },
      { id: "either", label: "EITHER IS FINE", hint: "Surprise me with the right fit" },
    ],
  },
];

export type Answers = Partial<Record<Question["id"], string>>;

/** Filter tags and words that speak for each priority */
const PRIORITY: Record<string, { tags: string[]; words: RegExp; phrase: string }> = {
  performance: {
    tags: ["Mechanical", "Magnetic Switch", "Optical", "Hot-swappable", "Light-weight", "Tri-Mode", "RGB Backlight", "RGB Mice"],
    words: /\b(pro|esports?|magnetic|rapid|dpi|hall effect|8k|4k|lightweight)\b/i,
    phrase: "fast, precise play",
  },
  comfort: {
    tags: ["Ergonomic", "Light-weight", "Multi-Device", "Numpad", "Scissor", "Membrane"],
    words: /\b(ergonomic|comfort|wrist|soft|memory foam|cushion|vertical)\b/i,
    phrase: "long, comfortable sessions",
  },
  quiet: {
    tags: ["Silent Click", "Membrane", "Scissor"],
    words: /\b(silent|quiet|mute|low[- ]noise)\b/i,
    phrase: "a quieter desk",
  },
};

const WIRELESS = ["Wireless", "2.4GHz", "Bluetooth", "Tri-Mode", "Wired + Wireless"];
const SINGULAR: Record<string, string> = { mice: "mouse", keyboards: "keyboard", headsets: "headset" };
const USE_PHRASE: Record<string, string> = { gaming: "gaming", office: "everyday work", both: "work and play" };

const text = (p: CatalogueProduct) => `${p.name} ${p.tagline} ${p.keywords ?? ""}`;
const isWireless = (p: CatalogueProduct) => (p.tags ?? []).some((t) => WIRELESS.includes(t)) || /\bwireless\b/i.test(text(p));
const isWired = (p: CatalogueProduct) => (p.tags ?? []).includes("Wired") || !isWireless(p);

export type Match = { product: CatalogueProduct; categoryLabel: string; why: string };

/** The three best products for the answers (fewer when the range is that small; none when the category is empty). */
export function matchGear(catalogue: Catalogue, a: Answers): Match[] {
  const inCategory = catalogue.products.filter((p) => p.category === a.category && p.image?.src);
  // Range: competitive play = Gaming, everyday work = Office; fall back to both when a range has none (Office has no headsets)
  const range = a.use === "gaming" || a.use === "office" ? a.use : null;
  const inRange = range ? inCategory.filter((p) => (p.range ?? "gaming") === range) : inCategory;
  const pool = inRange.length ? inRange : inCategory;

  const priority = PRIORITY[a.priority ?? ""];
  const fitsConnection = (p: CatalogueProduct) =>
    a.connection === "wireless" ? isWireless(p) : a.connection === "wired" ? isWired(p) : true;
  const priorityHits = (p: CatalogueProduct) => (priority ? (p.tags ?? []).filter((t) => priority.tags.includes(t)) : []);

  const scored = pool.map((p, i) => {
    const hits = priorityHits(p);
    const score = (fitsConnection(p) ? 10 : 0) + hits.length * 2 + (priority?.words.test(text(p)) ? 2 : 0);
    return { p, hits, score, i };
  });
  scored.sort((x, y) => y.score - x.score || x.i - y.i);

  return scored.slice(0, 3).map(({ p, hits }) => {
    const label = catalogue.categories.find((c) => c.slug === p.category && (c.range ?? "gaming") === (p.range ?? "gaming"))?.label ?? "";
    const connection = a.connection === "wireless" && isWireless(p) ? "wireless, " : a.connection === "wired" && isWired(p) ? "wired, " : "";
    const features = hits.slice(0, 2).join(" and ");
    const why = `${features ? `${features}: ` : ""}a ${connection}${SINGULAR[a.category ?? ""] ?? "pick"} for ${priority?.phrase ?? "your setup"} and ${USE_PHRASE[a.use ?? "both"]}.`;
    return { product: p, categoryLabel: label, why: why.charAt(0).toUpperCase() + why.slice(1) };
  });
}
