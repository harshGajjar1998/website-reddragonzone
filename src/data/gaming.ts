import type { GearQuizInfo } from "@/data/gearQuiz";
import type { Art } from "@/components/gaming/ArtImage";
import type { SpecKey } from "@/data/compare";
import type { DownloadGroup } from "@/data/pages";
import type { ProductRange } from "@/lib/useProductRange";

export type { ProductRange };

/** Display name + URL root of each product range */
export const RANGES: Record<ProductRange, { label: string; base: string }> = {
  gaming: { label: "Gaming", base: "/gaming" },
  office: { label: "Office", base: "/office" },
};

/* ==================================================================
   Catalogue types (Figma file "Untitled": Gaming Landing page,
   kEYBOARD PAGE, KEWBOARD DETAIL PAGE, SPECIAL PAGE). Categories and
   products come from the CMS (src/lib/cms) – add one there and its
   listing / detail page exists on the next build. The office range
   uses the same shapes (src/data/office.ts).
   ================================================================== */

/* ------------------------------------------------------------------
   Categories
   ------------------------------------------------------------------ */

/** A product tag. `key` is fixed for the ones the site gives a place to ("featured", "new-arrivals", "best-sellers"). */
export type ProductLabel = { key: string; name: string };

export type FilterGroup = {
  title: string;
  options: string[];
  /** Render options in two columns (Layout & Size, Connectivity …) */
  columns?: 1 | 2;
  /** Starts collapsed (Key Features in the design) */
  collapsed?: boolean;
};

export type GamingCategory = {
  /** CMS entry id (used by the CMS visual editor's preview) */
  cmsId?: number;
  /** Defaults to "gaming" */
  range?: ProductRange;
  slug: string;
  /** Nav / tile label */
  label: string;
  /** Tile label when it wraps onto two lines */
  labelLines?: [string, string];
  /** Oversized grey word behind the tile label */
  ghost: string;
  /** Product render on the "Gaming Category" slider tile (720×308) */
  tileArt: Art;
  /** Tile label top – the design nudges a few */
  tileLabelTop?: number;
  /** Render on the 390×152 mobile tile (Figma "Game Product" screen 2); a generic placement is used when absent */
  mobileTileArt?: Art;

  /* Category landing page */
  hero: {
    breadcrumb: string;
    title: string;
    description: string;
    image: Art;
  };
  listing: {
    breadcrumb: string;
    title: string;
    description: string;
    /** 956×439 banner above the product grid (page 1 only) */
    banner?: string;
  };
  filters: FilterGroup[];
};

/** Placement of a render inside a card; may swap in a card-specific (e.g. pre-rendered) image */
export type ArtSpec = Omit<Art, "src" | "width" | "height" | "alt"> & Partial<Pick<Art, "src" | "width" | "height">>;

export type GalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  bg?: string;
  /** Figma fill crop inside the 337×368 cell (defaults to cover) */
  crop?: Art["crop"];
};

/** A photo below the product page's hero, shown whole in its own shape (CMS "Photos below the top of the page") */
export type StoryPhoto = { src: string; width: number; height: number; alt: string; kind: "lifestyle" | "feature" | "banner" | "product" };

/** A colour swatch: its photo (`image`), more photos in that colour (`gallery`) and its photos below the hero (`story`). */
export type ProductColour = { name: string; hex: string; image?: GalleryImage; gallery?: GalleryImage[]; story?: StoryPhoto[] };

/**
 * A version in the product page's model switcher: a link to its own page, or (no `href`) its own
 * name, photos and colours shown on this page when picked.
 */
export type ProductModule = {
  label: string;
  href?: string;
  /** The CMS links this version to this same page (old-site pages list several models): it switches in place */
  here?: boolean;
  name?: string;
  gallery?: GalleryImage[];
  colors?: ProductColour[];
  /** Its photos below the hero */
  story?: StoryPhoto[];
  /** Its Product Details panel, when its specs differ from the product's (CMS spec masters) */
  specs?: ProductSpecs;
};

export type ProductFeature = {
  image: { src: string; width: number; height: number; bg?: string };
  title?: string;
  text?: string;
  /** 740px wide card (else 524px) */
  wide?: boolean;
};

/** Hero of the featured ("special") product page */
export type FeaturedHero = {
  eyebrow: string;
  title: string;
  description: string;
  /** Vertical outlined model name beside the product */
  model: string;
  /** Two-line faint outlined wordmark */
  ghostLines: [string, string];
  image: { src: string; alt: string };
  thumbnails: { src: string; alt: string }[];
};

export type FeaturedDetail = {
  hero: FeaturedHero;
  showcase: {
    title: [string, string];
    description: string;
    /** 1280×600 lead image and 1280×512 closing image */
    banners?: { top?: string; bottom?: string };
    /** Mobile 362×232 banners (Figma "Spice detal" screen 2) */
    mobileBanners?: { top?: string; bottom?: string };
    /** `mobileImage`: 136×144 thumbnail used by the mobile feature rows */
    cards: { title: string; text: string; image: Art; mobileImage?: string }[];
  };
  exploded?: boolean;
  /** Callout labels on the exploded view, in callout order */
  explodedParts?: string[];
  /** Pre-labelled exploded render used on mobile (391×545) */
  mobileExploded?: string;
};

export type ProductSpecs = {
  /** Lines under "Dimensions" */
  dimensions: string[];
  /** Titled lists under "Technical Specifications" */
  technical: { title: string; items: string[] }[];
};

export type GamingProduct = {
  /** CMS entry id (used by the CMS visual editor's preview) */
  cmsId?: number;
  /** Defaults to "gaming" */
  range?: ProductRange;
  slug: string;
  category: string;
  name: string;
  /** Model number, e.g. K617-RGB */
  model?: string;
  series?: string;
  /** Top-right label on cards */
  keywords: string;
  /** Hover tagline on cards */
  tagline: string;
  description?: string;
  /** Primary render used on cards; `alt` = the CMS image description, when set */
  image: { src: string; width: number; height: number; alt?: string };
  /** Placement inside a 308×384 card (default: 274px square at 17,76) */
  smallArt?: ArtSpec;
  /** Placement inside a 470×416 card (default: 422px square at 24,-3) */
  largeArt?: ArtSpec;
  /** Values matched against the category's filter options */
  tags?: string[];
  /** Labels from the CMS (Catalogue → Tags): shown on cards, in the Tags filter, and they order the lists */
  labels?: ProductLabel[];
  /** Category page only: the filter options this product matches (tags plus options named in its name, tagline or specs); see listingFor() in lib/cms */
  filterTags?: string[];
  /** Spec filter options this product matches ("Connection: 2.4 GHz"), from the CMS spec values */
  facets?: string[];
  /** CMS "Price tier" (Budget / Mid-range / Premium), when filled in; it sets the gear level in the Find Your Gear quiz */
  priceTier?: string;
  gallery?: GalleryImage[];
  story?: StoryPhoto[];
  modules?: ProductModule[];
  /** image: the photo shown first in the gallery while this colour is picked */
  colors?: ProductColour[];
  details?: { title: string; body: string }[];
  /** In the Box list from the CMS, one item per line */
  inBox?: string[];
  /** Structured "Specifications" panel content; see productSpecs() in data/productInfo.ts */
  specs?: ProductSpecs;
  /** Compare-table values set in the CMS (only the filled-in ones) */
  compare?: Partial<Record<SpecKey | "summary", string>>;
  /** Finder / "Manuals & Software" files from the CMS (Drivers & firmware), grouped by type */
  downloads?: DownloadGroup[];
  keyFeatures?: {
    description: string;
    hero: { src: string; width: number; height: number; crop?: Art["crop"] };
    items: ProductFeature[];
  };
  /** Featured products get the "special" detail page */
  featured?: FeaturedDetail;
  /** A version card (see versionCards()): the version's label; its link opens the product page with it picked */
  version?: string;
};

/** Every product and category (gaming + office), for client features that span the whole range: Compare, the Finder */
export type Catalogue = { products: CatalogueProduct[]; categories: CatalogueCategory[] };
/** What Compare and the Finder need of a product (kept small: it is one file for the whole range) */
export type CatalogueProduct = Pick<
  GamingProduct,
  "range" | "slug" | "category" | "name" | "model" | "series" | "keywords" | "tagline" | "image" | "smallArt" | "tags" | "compare" | "downloads"
> & {
  /** Its kind in a combined category ("Webcam"), so Compare keeps to one kind (see compareGroup) */
  type?: string;
  /** Find Your Gear quiz traits and gear level (data/gearQuiz.ts) */
  quiz?: GearQuizInfo;
  /** The versions shown on this product's page without a page of their own (found by Search) */
  versions?: { label: string; name: string; image?: GamingProduct["image"] }[];
};
export type CatalogueCategory = Pick<GamingCategory, "range" | "slug" | "label">;

/** The category a product belongs to, matched within its range */
export const categoryOf = (catalogue: Catalogue, product: Pick<GamingProduct, "range" | "category">) =>
  catalogue.categories.find((c) => c.slug === product.category && (c.range ?? "gaming") === (product.range ?? "gaming"));

export const rangeOf = (x: { range?: ProductRange }) => RANGES[x.range ?? "gaming"];

export const categoryHref = (c: Pick<GamingCategory, "range" | "slug">) => `${rangeOf(c).base}/${c.slug}`;

export const productHref = (p: Pick<GamingProduct, "range" | "category" | "slug"> & { version?: string }) =>
  `${rangeOf(p).base}/${p.category}/${p.slug}${p.version ? `?v=${encodeURIComponent(p.version)}` : ""}`;

/**
 * Combined categories (Content Creation: microphones, webcams, stream stations; PC Components: monitors,
 * cases, coolers…) hold several kinds of product, told apart by the CMS spec filter "Product type".
 * There, filters and comparisons stay within one kind. Speakers is one family (2.0, 5.1, soundbar) and
 * keeps comparing across kinds.
 */
export const PRODUCT_TYPE = "Product type";
const ONE_FAMILY = new Set(["speakers"]);
export const splitsByType = (category: string) => !ONE_FAMILY.has(category);

/** A product's kind ("Webcam") in a combined category; undefined elsewhere */
export const productType = (p: Pick<GamingProduct, "category" | "facets">) =>
  splitsByType(p.category) ? p.facets?.find((f) => f.startsWith(`${PRODUCT_TYPE}: `))?.slice(PRODUCT_TYPE.length + 2) : undefined;

/** "Webcam" → "webcams", "Power supply" → "power supplies", "PC case" → "PC cases" */
export function pluralKind(kind: string) {
  const s = kind.replace(/^([A-Z])(?=[a-z])/, (c) => c.toLowerCase());
  if (/[^aeiou]y$/.test(s)) return `${s.slice(0, -1)}ies`;
  if (/(s|x|ch|sh)$/.test(s)) return `${s}es`;
  return `${s}s`;
}

/** Products that may share a comparison: same range and category, and in a combined category the same kind */
export const compareGroup = (p: Pick<GamingProduct, "range" | "category"> & { type?: string; facets?: string[] }) => {
  const type = p.type ?? productType(p);
  return `${rangeOf(p).base}/${p.category}${type ? `|${type}` : ""}`;
};
export const compareGroupLabel = (p: Pick<GamingProduct, "category"> & { type?: string; facets?: string[] }) => {
  const type = p.type ?? productType(p);
  return type ? pluralKind(type) : p.category.replace(/-/g, " ");
};

const normName = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * The index of the version that is this product's own page (as the product page's switch picks it):
 * the one linking here, else the one labelled or named like the product, else the first without a link.
 */
export function currentVersion(product: Pick<GamingProduct, "slug" | "name" | "model" | "modules">): number {
  const modules = product.modules ?? [];
  const here = `/${product.slug}/`;
  const names = [product.name, product.model].filter(Boolean).map((s) => normName(s!));
  const linksHere = (m: ProductModule) => !!m.here || (!!m.href && (m.href.endsWith(here) || m.href.endsWith(here.slice(0, -1))));
  // Several versions can link here: the one the address names (/k552-m-pt/ → K552-M PT), else the one named like the product
  let i = modules.findIndex((m) => linksHere(m) && normName(m.label) === normName(product.slug));
  if (i < 0) i = modules.findIndex((m) => linksHere(m) && (names.includes(normName(m.label)) || (!!m.name && names.includes(normName(m.name)))));
  if (i < 0) i = modules.findIndex(linksHere);
  if (i < 0) i = modules.findIndex((m) => names.includes(normName(m.label)));
  if (i < 0) i = modules.findIndex((m) => !!m.name && names.includes(normName(m.name)));
  if (i < 0) i = modules.findIndex((m) => !m.href);
  return i;
}

/** A version's name: its own, else the product's with this version's model in it ("KUMARA RT K552BGC-M" → "KUMARA RT K552-M PT") */
export function versionName(product: Pick<GamingProduct, "name" | "model">, m: ProductModule): string {
  if (m.name) return m.name;
  if (product.model && product.name.includes(product.model)) return product.name.replace(product.model, m.label);
  return product.name;
}

/**
 * The version whose name and photos the product page shows for the version at `index`: a picked one, or this page's own
 * version when it isn't what the product's name says (old-site pages that carry another model's name and photos).
 */
export function shownVersion(product: Pick<GamingProduct, "slug" | "name" | "model" | "modules">, index: number): ProductModule | undefined {
  const current = currentVersion(product);
  const m = product.modules?.[index];
  if (!m) return undefined;
  if (index !== current) return m;
  return normName(versionName(product, m)) !== normName(product.name) ? m : undefined;
}

/**
 * The old site lists every version as a product of its own (CA-606B-2F … CA-616B; GB-110 … GB-127). Here a
 * version without its own page lives on its product's page, so listings and search show it as a card of its own
 * that opens that page with the version picked. Only versions with their own name, photos or colours count.
 */
export function versionCards(product: GamingProduct): GamingProduct[] {
  const modules = product.modules ?? [];
  const current = currentVersion(product);
  return modules.flatMap((m, i) => {
    if (i === current || m.href || m.here || !(m.name || m.gallery?.length || m.colors?.length)) return [];
    const photo = m.gallery?.[0] ?? m.colors?.find((c) => c.image)?.image;
    return [
      {
        ...product,
        // The tags are on the product, so its versions don't all move up the list with it
        labels: undefined,
        name: m.name || m.label,
        model: m.label,
        version: m.label,
        ...(photo ? { image: { src: photo.src, width: photo.width, height: photo.height, alt: photo.alt } } : {}),
        gallery: m.gallery ?? product.gallery,
        colors: m.colors ?? product.colors,
      },
    ];
  });
}

/* ------------------------------------------------------------------
   Landing pages
   ------------------------------------------------------------------ */

export type GamingHeroContent = { title: [string, string]; description: string; image: string };

export type LatestItem = {
  name: string;
  href: string;
  /** Art when the item sits in the centre stage / in a side slot */
  center: Art;
  side: Art;
  /** Exact pre-rendered art for a slot (overrides the generic `side` placement) */
  slots?: { left?: Art; right?: Art };
  /** Visible product inside the centre image (fractions of the image), used to size it in the side slots */
  centerBounds?: { l: number; t: number; r: number; b: number };
};

export type FeaturedCard = {
  product: Pick<GamingProduct, "range" | "category" | "slug">;
  name: string;
  label: string;
  description: string;
  /** Layers inside the 416×432 card */
  art: Art[];
};

/* ------------------------------------------------------------------
   Featured products – mobile grid (Figma "Game Product" screen 4):
   twelve 171×205 cards. `image.box` is relative to the card.
   ------------------------------------------------------------------ */

export type MobileFeaturedCard = {
  name: string;
  description: string;
  href: string;
  image: Art;
};

export type GamingContent = {
  categories: GamingCategory[];
  products: GamingProduct[];
  hero: GamingHeroContent;
  latest: LatestItem[];
  featuredCards: FeaturedCard[];
  featuredGrid: MobileFeaturedCard[];
};
