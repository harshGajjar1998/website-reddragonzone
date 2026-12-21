import type { Catalogue, CatalogueProduct, GamingProduct } from "@/data/gaming";

/*
 * Find Your Perfect Gear (21 Dec 2026): usage → gear category → up to 2 features → gear level,
 * then a rule-based shortlist of 2–3 products.
 *
 * Nothing here is entered per product: traits come from the CMS spec filters and tags at build time
 * (gearQuizInfo, stored in the catalogue as `quiz`), so a new product joins the quiz by itself.
 * Gear level: no prices exist yet, so each category's products are ranked by their specs into three
 * equal levels. A CMS "Price tier" (Budget / Mid-range / Premium), once filled in, overrides the guess.
 */

/* ---------------- build time: traits and level ---------------- */

export type GearQuizInfo = { t: string[]; lv: 1 | 2 | 3; f?: 1 };

type Has = (...keys: string[]) => boolean;
type Rule = (has: Has, text: string) => boolean;

/** Trait → how the product shows it (filter values "Title: value", tags, or its name and tagline) */
const TRAITS: Record<string, Rule> = {
  wireless: (h, t) => h("Connection: 2.4 GHz", "Connection: Bluetooth", "Wireless", "2.4GHz", "Bluetooth", "Tri-Mode", "Wired + Wireless") || /\bwireless\b/i.test(t),
  multi: (h) => (h("Connection: 2.4 GHz", "2.4GHz") && h("Connection: Bluetooth", "Bluetooth")) || h("Tri-Mode"),
  light: (h) => h("Weight: Under 60 g", "Weight: 60–80 g", "Shape: Lightweight shell", "Light-weight"),
  ergo: (h) => h("Shape: Ergonomic", "Shape: Vertical", "Ergonomic"),
  buttons: (h) => h("Buttons: 10 or more", "Shape: MMO side buttons", "MMO", "Features: Macro keys"),
  rgb: (h) => h("Lighting: RGB", "RGB Mice", "RGB Backlight", "RGB Headsets"),
  esports: (h) => h("Max DPI: Over 26,000", "Polling rate: Over 1,000 Hz", "Features: Rapid trigger"),
  dpi: (h) => h("Max DPI: 12,000–26,000", "Max DPI: Over 26,000"),
  compact: (h) => h("Layout: 60%", "Layout: 65%", "Layout: 75%", "Layout: TKL (80%)", "60%", "65%", "75%", "TKL (80%)"),
  full: (h) => h("Layout: Full-size (100%)", "Layout: 96%", "Layout: 90%", "Full-Size", "96%", "Numpad"),
  magnetic: (h) => h("Switch type: Magnetic (Hall effect)", "Features: Rapid trigger", "Magnetic Switch"),
  quiet: (h) => h("Switch type: Membrane", "Switch type: Scissor", "Features: Low profile", "Membrane", "Scissor", "Silent Click", "Quiet Keys"),
  hotswap: (h) => h("Features: Hot-swappable", "Hot-swappable"),
  mech: (h) => h("Switch type: Mechanical", "Mechanical"),
  extras: (h) => h("Features: Display screen", "Features: PBT keycaps", "LCD Display"),
  surround: (h) => h("Features: Surround sound"),
  anc: (h) => h("Features: Active noise cancelling"),
  mic: (h) => h("Microphone: Removable", "Microphone: Retractable"),
  console: (h) => h("Compatible with: PS4", "Compatible with: PS5", "Compatible with: Xbox", "Compatible with: Nintendo Switch"),
  set: (h) => h("Includes: Headset", "Includes: Mouse pad"),
  hall: (h) => h("Features: Hall-effect sticks", "Features: Hall-effect triggers"),
  vibration: (h) => h("Features: Vibration"),
  motion: (h) => h("Features: Six-axis gyroscope"),
  microphone: (h) => h("Product type: Microphone", "Microphones"),
  webcam: (h) => h("Product type: Webcam", "Webcams"),
  station: (h) => h("Product type: Stream station", "Stream Stations"),
  usb: (h) => h("Plug: USB"),
  pro: (_, t) => /\b(pro|ult|ultra|8k|4k|elite)\b/i.test(t),
};

/** Points toward the gear level, per category (the specs that mark a step up) */
const LEVEL: Record<string, Record<string, number>> = {
  mice: { wireless: 1, multi: 1, dpi: 1, esports: 2, light: 1, pro: 1 },
  keyboards: { magnetic: 2, esports: 1, hotswap: 1, wireless: 1, multi: 1, mech: 1, extras: 1 },
  headsets: { wireless: 1, multi: 1, surround: 1, anc: 2, pro: 1 },
  combo: { wireless: 1, multi: 1, mech: 1, set: 1 },
  gamepads: { hall: 2, wireless: 1, motion: 1, pro: 1 },
  "content-creation": { station: 2, pro: 1, usb: 0 },
};

const TIER: Record<string, 1 | 2 | 3> = { Budget: 1, "Mid-range": 2, Premium: 3 };

/** Quiz traits and level for every product in a quiz category, keyed by range/category/slug */
export function gearQuizInfo(products: GamingProduct[]): Map<string, GearQuizInfo> {
  const out = new Map<string, GearQuizInfo>();
  const byCategory = new Map<string, { key: string; t: string[]; pts: number; tier?: 1 | 2 | 3; f?: 1 }[]>();
  for (const p of products) {
    const weights = LEVEL[p.category];
    if (!weights) continue;
    const own = new Set([...(p.facets ?? []), ...(p.tags ?? [])]);
    const has: Has = (...keys) => keys.some((k) => own.has(k));
    const text = `${p.name} ${p.tagline ?? ""}`;
    const t = Object.keys(TRAITS).filter((k) => TRAITS[k](has, text));
    const pts = t.reduce((sum, k) => sum + (weights[k] ?? 0), 0);
    const featured = p.labels?.some((l) => l.key === "featured" || l.key === "new-arrivals");
    const row = { key: quizKey(p), t, pts, tier: TIER[p.priceTier ?? ""], ...(featured ? { f: 1 as const } : {}) };
    byCategory.set(p.category, [...(byCategory.get(p.category) ?? []), row]);
  }
  // Three equal levels by spec points within the category (ties share a level)
  for (const rows of byCategory.values()) {
    for (const r of rows) {
      // Mid-rank: products tied on points sit in the middle of their tie, not at its bottom
      const below = (rows.filter((o) => o.pts < r.pts).length + (rows.filter((o) => o.pts === r.pts).length - 1) / 2) / rows.length;
      const lv = r.tier ?? (below < 1 / 3 ? 1 : below < 2 / 3 ? 2 : 3);
      out.set(r.key, { t: r.t, lv, ...(r.f ? { f: r.f } : {}) });
    }
  }
  return out;
}

export const quizKey = (p: Pick<GamingProduct, "range" | "category" | "slug">) => `${p.range ?? "gaming"}/${p.category}/${p.slug}`;

/* ---------------- the questions ---------------- */

export type QuizAnswer = { id: string; label: string; hint: string };
export type Answers = { use?: string; category?: string; features?: string[]; level?: string };
export type QuizStep = {
  id: keyof Answers;
  title: [string, string];
  /** Up to this many answers can be picked ("No preference" stands alone) */
  pick?: number;
  image: { src: string; opacity?: number };
  answers: (a: Answers) => QuizAnswer[];
};

const USES: QuizAnswer[] = [
  { id: "competitive", label: "COMPETITIVE GAMING", hint: "Every millisecond counts" },
  { id: "casual", label: "CASUAL GAMING & STREAMING", hint: "Play, stream and enjoy the show" },
  { id: "work", label: "WORK & STUDY", hint: "Long days at the desk" },
  { id: "all", label: "A BIT OF EVERYTHING", hint: "One setup for work and play" },
];

/** Quiz category → catalogue category */
const CATEGORIES: (QuizAnswer & { slug: string; work?: false; workLabel?: [string, string] })[] = [
  { id: "mouse", slug: "mice", label: "MOUSE", hint: "Aim, click, navigate" },
  { id: "keyboard", slug: "keyboards", label: "KEYBOARD", hint: "Every keystroke, your way" },
  { id: "headset", slug: "headsets", label: "HEADSET", hint: "Hear everything, be heard" },
  { id: "combo", slug: "combo", label: "KEYBOARD + MOUSE", hint: "A matching set in one box" },
  { id: "gamepad", slug: "gamepads", label: "GAMEPAD", hint: "Play from the couch", work: false },
  { id: "streaming", slug: "content-creation", label: "STREAMING GEAR", hint: "Mic, webcam or stream station", workLabel: ["WEBCAM & MIC", "Look and sound clear on calls"] },
];

const NO_PREFERENCE: QuizAnswer = { id: "none", label: "NO PREFERENCE", hint: "Just find the best fit" };

/** Features to choose from, per category (each a trait above) */
const FEATURES: Record<string, QuizAnswer[]> = {
  mouse: [
    { id: "wireless", label: "WIRELESS", hint: "No cable drag" },
    { id: "light", label: "LIGHTWEIGHT", hint: "Under 80 g for fast flicks" },
    { id: "ergo", label: "ERGONOMIC SHAPE", hint: "Comfort for long sessions" },
    { id: "buttons", label: "EXTRA BUTTONS", hint: "Macros and MMO side keys" },
    { id: "rgb", label: "RGB LIGHTING", hint: "Light up your setup" },
  ],
  keyboard: [
    { id: "wireless", label: "WIRELESS", hint: "A tidy, cable-free desk" },
    { id: "compact", label: "COMPACT LAYOUT", hint: "60% to TKL, more mouse room" },
    { id: "full", label: "FULL-SIZE WITH NUMPAD", hint: "Every key you need" },
    { id: "magnetic", label: "MAGNETIC SWITCHES", hint: "Rapid trigger for fast play" },
    { id: "quiet", label: "QUIET TYPING", hint: "Soft, low-noise keys" },
  ],
  headset: [
    { id: "wireless", label: "WIRELESS", hint: "Move freely" },
    { id: "surround", label: "SURROUND SOUND", hint: "Hear where it comes from" },
    { id: "mic", label: "DETACHABLE MIC", hint: "Take it off when you listen" },
    { id: "console", label: "WORKS WITH CONSOLES", hint: "PlayStation, Xbox, Switch" },
    { id: "rgb", label: "RGB LIGHTING", hint: "Glow that matches your rig" },
  ],
  combo: [
    { id: "wireless", label: "WIRELESS", hint: "One receiver, no cables" },
    { id: "mech", label: "MECHANICAL KEYS", hint: "Crisp, solid key feel" },
    { id: "quiet", label: "QUIET KEYS", hint: "Easy on the people around you" },
    { id: "set", label: "COMPLETE SET", hint: "Headset or mouse pad included" },
  ],
  gamepad: [
    { id: "wireless", label: "WIRELESS", hint: "Play from anywhere" },
    { id: "hall", label: "HALL-EFFECT STICKS", hint: "No stick drift" },
    { id: "vibration", label: "VIBRATION", hint: "Feel every hit" },
    { id: "motion", label: "MOTION CONTROL", hint: "Six-axis gyroscope" },
  ],
  streaming: [
    { id: "microphone", label: "MICROPHONE", hint: "Clear voice for streams and calls" },
    { id: "webcam", label: "WEBCAM", hint: "Look sharp on camera" },
    { id: "station", label: "STREAM STATION", hint: "Control your stream at a touch" },
    { id: "usb", label: "PLUG-AND-PLAY USB", hint: "No audio interface needed" },
  ],
};

const LEVELS: QuizAnswer[] = [
  { id: "1", label: "ESSENTIALS", hint: "Reliable gear that does the job" },
  { id: "2", label: "STEP UP", hint: "More features, great value" },
  { id: "3", label: "PRO-GRADE", hint: "Top specs for serious play" },
  { id: "any", label: "ANY LEVEL", hint: "Just the best match" },
];

export const QUIZ: QuizStep[] = [
  { id: "use", title: ["WHERE WILL YOU", "USE IT MOST?"], image: { src: "/images/quiz/step-2.webp" }, answers: () => USES },
  {
    id: "category",
    title: ["WHAT ARE WE", "TUNING TODAY?"],
    image: { src: "/images/quiz/step-1.webp", opacity: 0.85 },
    answers: (a) =>
      CATEGORIES.filter((c) => a.use !== "work" || c.work !== false).map((c) =>
        a.use === "work" && c.workLabel ? { id: c.id, label: c.workLabel[0], hint: c.workLabel[1] } : { id: c.id, label: c.label, hint: c.hint },
      ),
  },
  {
    id: "features",
    title: ["WHAT MATTERS", "MOST TO YOU?"],
    pick: 2,
    image: { src: "/images/quiz/step-3.webp" },
    answers: (a) => [...(FEATURES[a.category ?? ""] ?? []), NO_PREFERENCE],
  },
  { id: "level", title: ["WHAT LEVEL", "ARE YOU AFTER?"], image: { src: "/images/quiz/step-4.webp" }, answers: () => LEVELS },
];

/* ---------------- the recommendation rules ---------------- */

/** Traits that suit each usage (a small bonus, never a filter) */
const SUITS: Record<string, string[]> = {
  competitive: ["esports", "light", "magnetic", "hotswap", "compact", "surround", "hall", "dpi"],
  casual: ["rgb", "surround", "mic", "console", "set", "vibration", "station", "microphone"],
  work: ["quiet", "ergo", "wireless", "multi", "full", "mic", "webcam", "usb"],
  all: ["wireless", "multi", "ergo", "rgb"],
};
const USE_PHRASE: Record<string, string> = { competitive: "competitive gaming", casual: "gaming and streaming", work: "work and study", all: "work and play" };
const LEVEL_PHRASE: Record<string, string> = { 1: "Great-value", 2: "Step-up", 3: "Pro-grade" };
/** Model family ("GW600" for "FOBOS GW600-1"), so one model's versions don't fill the shortlist */
const family = (p: CatalogueProduct) => p.name.toUpperCase().match(/\b[A-Z]{1,3}-?\d{3,4}/)?.[0]?.replace("-", "") ?? p.series ?? p.slug;

export type Match = { product: CatalogueProduct; categoryLabel: string; why: string; hits: string[] };
export type Result = { matches: Match[]; closest: boolean };

const label = (category: string, id: string) => FEATURES[category]?.find((f) => f.id === id)?.label ?? id;
const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

/**
 * 1. Must match: the category, a photo, and the range the usage points to (Gaming or Office; both
 *    ranges when that range has fewer than 2).
 * 2. Gear level: the chosen level; when fewer than 2 products have it, the levels next to it ("closest").
 * 3. Score: each chosen feature +4, each trait that suits the usage +1 (up to 3), right level +2,
 *    Featured / New Arrivals +1; "Any level" prefers the higher levels.
 * 4. Two picks, plus a third only when it has a chosen feature (or none were chosen); one per model family.
 */
export function recommendGear(catalogue: Catalogue, a: Answers): Result {
  const slug = CATEGORIES.find((c) => c.id === a.category)?.slug;
  const all = catalogue.products.filter((p) => p.category === slug && p.quiz && p.image?.src);
  const range = a.use === "work" ? "office" : a.use === "competitive" || a.use === "casual" ? "gaming" : null;
  const inRange = range ? all.filter((p) => (p.range ?? "gaming") === range) : all;
  let pool = inRange.length >= 2 ? inRange : all;

  let closest = false;
  const level = a.level && a.level !== "any" ? Number(a.level) : null;
  if (level) {
    const exact = pool.filter((p) => p.quiz!.lv === level);
    const near = pool.filter((p) => Math.abs(p.quiz!.lv - level) <= 1);
    if (exact.length >= 2) pool = exact;
    else {
      closest = true;
      pool = near.length >= 2 ? near : pool;
    }
  }

  const wanted = (a.features ?? []).filter((f) => f !== "none");
  const suits = SUITS[a.use ?? "all"] ?? [];
  const scored = pool.map((p, i) => {
    const q = p.quiz!;
    const hits = wanted.filter((f) => q.t.includes(f));
    const score =
      hits.length * 4 +
      Math.min(3, suits.filter((s) => q.t.includes(s)).length) +
      (level && q.lv === level ? 2 : 0) +
      (level ? 0 : q.lv) +
      (q.f ?? 0);
    return { p, hits, score, i };
  });
  scored.sort((x, y) => y.score - x.score || x.i - y.i);

  const picks: typeof scored = [];
  for (const s of scored) {
    if (picks.length === 3) break;
    if (picks.some((x) => family(x.p) === family(s.p))) continue;
    if (picks.length === 2 && wanted.length && !s.hits.length) break;
    picks.push(s);
  }
  if (wanted.length && picks[0] && picks[0].hits.length < wanted.length) closest = true;

  const matches = picks.map(({ p, hits }) => {
    const categoryLabel = catalogue.categories.find((c) => c.slug === p.category && (c.range ?? "gaming") === (p.range ?? "gaming"))?.label ?? "";
    const features = hits.map((h) => sentence(label(a.category ?? "", h))).join(" · ");
    const why = `${features ? `${features}. ` : ""}${LEVEL_PHRASE[p.quiz!.lv]} gear for ${USE_PHRASE[a.use ?? "all"]}.`;
    return { product: p, categoryLabel, why, hits };
  });
  return { matches, closest };
}
