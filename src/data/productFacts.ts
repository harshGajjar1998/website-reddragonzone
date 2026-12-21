/* ------------------------------------------------------------------
   Facts from a product's CMS specs ("Label: value" lines), used by the product page's
   description fallback and its "Compare similar products" table
   ------------------------------------------------------------------ */
import { compareGroup, type GamingProduct } from "@/data/gaming";

const cache = new WeakMap<GamingProduct, Map<string, string>>();

/** "Weight: 96 g" → Weight ⇒ 96 g. The free lines under "More details" are left out: they have no standard names. */
export function productFacts(product: GamingProduct): Map<string, string> {
  const known = cache.get(product);
  if (known) return known;
  const facts = new Map<string, string>();
  const groups = (product.specs?.technical ?? []).filter((g) => g.title !== "More details");
  for (const line of [...groups.flatMap((g) => g.items), ...(product.specs?.dimensions ?? [])]) {
    const at = line.indexOf(": ");
    const label = line.slice(0, at).replace(/ \(.*\)$/, "");
    if (at > 0 && !facts.has(label)) facts.set(label, line.slice(at + 2));
  }
  cache.set(product, facts);
  return facts;
}

/** Most useful first; other specs follow in the CMS order */
const ORDER = [
  "Connection", "Layout", "Number of keys", "Switch type", "Switches", "Hot-swappable", "Style", "Sensor", "Max DPI",
  "Polling rate", "Buttons", "Driver size", "Impedance", "Battery", "Lighting", "Weight", "Dimensions",
];
const rank = (label: string) => (ORDER.includes(label) ? ORDER.indexOf(label) : ORDER.length);

/** An all-capitals tagline in sentence case: "WIRELESS GAMING HEADSET" → "Wireless gaming headset" */
export function taglineText(tagline: string) {
  const t = tagline.trim().replace(/\.$/, "");
  if (/[a-z]/.test(t)) return t;
  return (t.charAt(0) + t.slice(1).toLowerCase()).replace(/\b(rgb|usb|dpi|led|tkl|anc|pc)\b/gi, (w) => w.toUpperCase()).replace(/\bredragon\b/g, "Redragon");
}

/** The CMS description, else the tagline and the product's main specs. */
export function productDescription(product: GamingProduct) {
  if (product.description) return product.description;
  const facts = productFacts(product);
  const main = ORDER.filter((label) => facts.has(label))
    .slice(0, 4)
    .map((label) => `${label.charAt(0).toLowerCase()}${label.slice(1)}: ${facts.get(label)}`)
    .join("; ");
  const tagline = taglineText(product.tagline);
  return [tagline && `${tagline}.`, main && `${main.charAt(0).toUpperCase()}${main.slice(1)}.`].filter(Boolean).join(" ");
}

/** Values that say most about how alike two products are */
const KEY_LABELS = ["Switch type", "Layout", "Style", "Connection"];

/** Up to three products of the same range and category that share most with this one. */
export function similarProducts(product: GamingProduct, products: GamingProduct[]): GamingProduct[] {
  const mine = productFacts(product);
  const score = (other: GamingProduct) => {
    const theirs = productFacts(other);
    let n = 0;
    for (const [label, value] of mine) {
      if (theirs.has(label)) n += 1;
      if (KEY_LABELS.includes(label) && theirs.get(label) === value) n += 3;
    }
    return n;
  };
  // In a combined category only the same kind: a webcam beside webcams, not microphones
  const group = compareGroup(product);
  return products
    .filter((p) => p.slug !== product.slug && compareGroup(p) === group && p.image.src)
    .map((p) => ({ p, n: score(p) }))
    .sort((a, b) => b.n - a.n || a.p.name.localeCompare(b.p.name))
    .slice(0, 3)
    .map(({ p }) => p);
}

/** Rows at least two of the products have a value for; at most 12. */
export function comparisonRows(products: GamingProduct[]) {
  const facts = products.map(productFacts);
  const labels = [...new Set(facts.flatMap((f) => [...f.keys()]))].filter((label) => facts.filter((f) => f.has(label)).length >= 2);
  return labels
    .map((label, i) => ({ label, i }))
    .sort((a, b) => rank(a.label) - rank(b.label) || a.i - b.i)
    .slice(0, 12)
    .map(({ label }) => ({ label, values: facts.map((f) => f.get(label)) }));
}
