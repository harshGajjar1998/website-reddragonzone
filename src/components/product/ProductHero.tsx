"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useEffectEvent, useState, type CSSProperties } from "react";
import { useProductChoice } from "@/components/product/ProductChoice";
import ProductLightbox from "@/components/product/ProductLightbox";
import ProductPointers from "@/components/product/ProductPointers";
import ProductThumbs from "@/components/product/ProductThumbs";
import { categoryHref, currentVersion, rangeOf, type FeaturedHero, type GalleryImage, type GamingCategory, type GamingProduct, type ProductModule } from "@/data/gaming";
import { productDescription } from "@/data/productFacts";

const uniqueBySrc = (images: GalleryImage[]) => images.filter((g, i) => g.src && images.findIndex((x) => x.src === g.src) === i);

/** "EISA PRO K686WB-RGB-PRO" → ["EISA PRO", "K686", "WB-RGB-PRO"]: the model part is shown in red. */
function splitName(name: string): [string, string, string] {
  // Two digits or more first: in "K1NG MAX M918-PRO" and "Tiger2 M709-1" the first word isn't the model
  const m = /(?:^|\s)([A-Z]+-?\d{2,})(.*)$/i.exec(name) ?? /(?:^|\s)([A-Z]+-?\d+)(.*)$/i.exec(name);
  return m ? [name.slice(0, m.index).trim(), m[1], m[2]] : [name, "", ""];
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Every run of whole words, normalised: "AATROX M811W- RGB-PRO manual" → aatrox, m811w, m811wrgbpro, … */
const runs = (text: string) => {
  const words = text.split(/\s+/).filter(Boolean);
  return words.flatMap((_, i) => words.slice(i).map((__, j) => norm(words.slice(i, i + j + 1).join(" "))));
};

/**
 * The product as the page shows it while a version is picked (`version`, a module without a page):
 * its name, its Product Details panel (when its specs differ), and the manuals and drivers of that version only. Files are matched by the version's
 * model in their title ("AATROX M811W-RGB-PRO manual"); a group with no match keeps all its files.
 * `module` is the highlighted module, which also narrows the files on the product's own version.
 */
function withVersion(product: GamingProduct, version: ProductModule | undefined, module: ProductModule | undefined): GamingProduct {
  const label = module ? norm(module.label) : "";
  const downloads = label
    ? product.downloads?.map((g) => {
        const mine = g.releases.filter((r) => runs(r.version).includes(label));
        return mine.length ? { ...g, releases: mine } : g;
      })
    : product.downloads;
  return { ...product, ...(version?.name ? { name: version.name } : {}), ...(version?.specs ? { specs: version.specs } : {}), ...(downloads ? { downloads } : {}) };
}

/** Reads ?v= on arrival and whenever it changes: Search can link to another version of the page that is already open. */
function VersionFromAddress({ onChange }: { onChange: (version: string | null) => void }) {
  const v = useSearchParams().get("v");
  const changed = useEffectEvent(onChange);
  useEffect(() => changed(v), [v]);
  return null;
}

// API: dynamic data – product details, photos, specs (via props)
/**
 * Product page hero (approved sample: public/samples/product-layouts): name, versions, colours, description and
 * panel links on the left; the outlined model name; the main photo with a sideways row of small photos under it,
 * on the spotlight panel (Gaming: dragon on silver; Office: pixel pattern on white). Every photo opens the viewer.
 * Phones: name, photo, small photos, details, outlined model name.
 */
export default function ProductHero({
  product,
  category,
  hero,
}: {
  product: GamingProduct;
  category: GamingCategory;
  /** Showcase products and launch pages: their own photos come first */
  hero?: FeaturedHero;
}) {
  const office = product.range === "office";
  const range = rangeOf(product);
  const { picked, setPicked, color, setColor, colorPicked, setColorPicked } = useProductChoice();
  const [viewer, setViewer] = useState<number | null>(null);

  /*
   * Module (model) switch: the versions of this product. The highlighted one is this page: the
   * module linking here, else the one named like this product, else the first without a link.
   * Another version either links to its own page, or (no link) has its own name, photos and
   * colours, and picking it shows those here. A version with neither is greyed out; with no
   * other version to show, the switch is hidden (it would do nothing).
   */
  const modules = product.modules ?? [];
  // Same choice as currentVersion() in data/gaming, which the listings' version cards use
  const current = currentVersion(product);
  const onPage = (m: ProductModule) => !m.href && !!(m.name || m.gallery?.length || m.colors?.length);
  const showModules = modules.some((m, i) => i !== current && (!!m.href || onPage(m)));
  const active = picked ?? current;
  const version = active !== current ? modules[active] : undefined;

  // What the page shows: this product, or the picked version's name, photos and colours
  const shown = withVersion(product, version, modules[active]);
  const baseGallery: GalleryImage[] = version?.gallery ?? [
    ...(hero ? [hero.image, ...hero.thumbnails].map((h) => ({ width: 1600, height: 1600, ...h })) : []),
    ...(product.gallery ?? (hero ? [] : [{ ...product.image, alt: product.image.alt || product.name }])),
  ];
  const colors = version?.colors ?? product.colors ?? [];
  // Several versions that all carry the same single colour name: it doesn't tell them apart, so it isn't shown
  const colorNames = new Set(modules.map((m) => (m.colors ?? []).map((c) => c.name).join("|")));
  const showColors = colors.length > 1 || (colors.length === 1 && !(showModules && modules.length > 1 && colorNames.size === 1));
  const own = [colors[color]?.image, ...(colors[color]?.gallery ?? [])].filter((g): g is GalleryImage => !!g);
  // A picked colour shows its own photos; with a single one, the other photos follow it
  const useOwn = own.length > 0 && (colorPicked || (!!version && !version.gallery));
  const photos = uniqueBySrc(useOwn ? (own.length > 1 ? own : [...own, ...baseGallery]) : baseGallery);
  const pickColor = (i: number) => {
    setColor(i);
    setColorPicked(true);
  };
  const pickVersion = (i: number) => {
    setPicked(i === current ? null : i);
    setColor(0);
    setColorPicked(false);
  };

  /** The address says ?v=<version> (a version card in a listing or Search, or a pick below), or none: this page's own */
  const showVersion = (v: string | null) => {
    const i = v ? modules.findIndex((m) => norm(m.label) === norm(v)) : current;
    if (i === active || (i >= 0 && i !== current && modules[i].href)) return;
    pickVersion(i < 0 ? current : i);
  };
  /** A pick goes into the address too, so it can be shared and a Search result for any version still counts as new */
  const chooseVersion = (i: number) => {
    pickVersion(i);
    window.history.replaceState(null, "", i === current ? window.location.pathname : `?v=${encodeURIComponent(modules[i].label)}`);
  };

  const router = useRouter();
  /** Up to 4 versions show as buttons (the design's switch); more (the old site's long model lists) as a drop-down */
  const moduleSwitch = (className = "mt-2") =>
    modules.length > 4 ? moduleSelect(className) : moduleButtons(className);

  const moduleSelect = (className: string) => (
    <div className={`${className} relative`}>
      <select
        aria-label="Model version"
        value={active}
        onChange={(e) => {
          const i = Number(e.target.value);
          const m = modules[i];
          if (m.href && i !== current) router.push(m.href);
          else chooseVersion(i);
        }}
        className="block w-full cursor-pointer appearance-none rounded-none border border-ink/50 bg-transparent py-[10px] pr-10 pl-3 font-lexend text-[14px] leading-[1.2] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dragon"
      >
        {modules.map((m, i) => (
          <option key={m.label} value={i} disabled={!(i === current || !!m.href || onPage(m))}>
            {m.label}
          </option>
        ))}
      </select>
      <svg aria-hidden viewBox="0 0 12 8" className="pointer-events-none absolute top-1/2 right-4 h-2 w-3 -translate-y-1/2 text-[#e60012]" fill="currentColor">
        <path d="M0 0h12L6 8z" />
      </svg>
    </div>
  );

  const moduleButtons = (className: string) => (
    <div role="group" aria-label="Model versions" className={`${className} flex border border-ink/50`}>
      {modules.map((m, i) => {
        const on = i === active;
        const usable = i === current || !!m.href || onPage(m);
        const cls = `flex min-w-0 flex-1 items-center justify-center px-2 py-[10px] text-center font-lexend text-[12px] leading-[1.2] [overflow-wrap:anywhere] ${
          on ? `bg-[#e60012] ${office ? "text-white" : "text-[#1f1c1c]"}` : usable ? "cursor-pointer text-ink hover:bg-black/5" : "text-ink/35"
        } ${i > 0 ? "border-l border-ink/50" : ""}`;
        if (m.href && i !== current) {
          return (
            <Link key={m.label} href={m.href} className={cls}>
              {m.label}
            </Link>
          );
        }
        return usable ? (
          <button key={m.label} type="button" aria-pressed={on} onClick={() => chooseVersion(i)} className={cls}>
            {m.label}
          </button>
        ) : (
          <span key={m.label} aria-disabled className={cls}>
            {m.label}
          </span>
        );
      })}
    </div>
  );

  const colorSwatches = (className = "mt-2 gap-3") => (
    <div role="radiogroup" aria-label="Color" className={`${className} flex flex-wrap`}>
      {colors.map((c, i) => (
        <button
          key={c.name + i}
          type="button"
          role="radio"
          aria-checked={i === color}
          aria-label={c.name}
          onClick={() => pickColor(i)}
          className={`size-6 cursor-pointer rounded-full ${
            i === color && colors.length > 1 ? "ring-2 ring-dragon ring-offset-2" : ""
          }`}
          style={{ background: c.hex }}
        />
      ))}
    </div>
  );

  const [lead, model, rest] = splitName(shown.name);
  const outlined = version ? model : hero?.model || model;
  const longest = Math.max(lead.length, model.length + rest.length);
  const main = photos[0];
  const label = "font-lexend text-[16px] font-medium leading-[1.2] text-ink";

  return (
    <section className={`relative overflow-hidden ${office ? "bg-white" : "bg-silver-mobile lg:bg-silver"}`}>
      <Suspense fallback={null}>
        <VersionFromAddress onChange={showVersion} />
      </Suspense>
      {/* Decoration: spotlight panel to the screen's right edge, its mark, and (Office) the faint outlined wordmark */}
      <div aria-hidden className={`pointer-events-none absolute inset-y-0 right-0 hidden overflow-clip lg:block ${office ? "left-[max(71.2%,calc(50%+305px))]" : "bg-hero-panel left-[max(71.9%,calc(50%+316px))]"}`}>
        {office ? (
          <>
            <Image src="/images/office/products/bm4195/hero-panel.png" alt="" fill sizes="30vw" />
            <Image src="/brand/redragon-logo-office.png" alt="" width={236} height={261} className="absolute right-0 bottom-0 h-[261px] w-[236px] object-cover opacity-5" />
          </>
        ) : (
          <Image src="/images/home/dragon-head-logo.png" alt="" width={524} height={345} className="absolute right-0 bottom-0 h-[196px] w-[297px] object-cover opacity-35" />
        )}
      </div>
      {office && outlined && (
        <p aria-hidden className="pointer-events-none absolute bottom-[-35px] left-[max(76px,calc(50%-644px))] hidden font-lato text-[128px] font-bold leading-none tracking-[-5.12px] whitespace-nowrap text-transparent [-webkit-text-stroke:1.675px_rgb(116_116_116/0.15)] lg:block">
          {outlined}
        </p>
      )}

      <div className="page-frame flex flex-col px-4 pt-8 max-lg:max-w-[640px] lg:grid lg:min-h-[688px] lg:grid-cols-[minmax(0,600px)_112px_minmax(404px,1fr)] lg:grid-rows-[minmax(0,1fr)_auto] lg:gap-x-3 lg:pt-0 lg:pr-[60px] lg:pl-20">
        <div className="contents lg:row-span-2 lg:block lg:min-w-0 lg:pt-16 lg:pb-12">
          <div className="order-1">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap gap-x-[0.3em] font-lato text-[14px] leading-normal text-ink/80 lg:text-[16px] lg:text-ink/70">
                <li>
                  <Link href={range.base} className="hover:text-dragon">
                    {range.label} Products
                  </Link>
                  <span aria-hidden className="ml-[0.3em]">/</span>
                </li>
                <li>
                  <Link href={categoryHref(category)} className="hover:text-dragon">
                    {range.label} {category.label}
                  </Link>
                  <span aria-hidden className="ml-[0.3em]">/</span>
                </li>
                <li aria-current="page">{product.name}</li>
              </ol>
            </nav>
            {/* Long names step down so they stay on two or three short lines */}
            <h1
              className={`mt-2 font-lexend-exa text-[32px] font-semibold leading-[1.2] text-ink [overflow-wrap:anywhere] lg:mt-[13px] ${
                longest <= 11 ? "lg:text-[min(56px,3.6vw)]" : longest <= 14 ? "lg:text-[min(44px,3.6vw)]" : "lg:text-[min(36px,3.6vw)]"
              }`}
            >
              {lead && <span className="block">{lead}</span>}
              {model && (
                <span className="block">
                  <span className="text-crimson">{model}</span>
                  {rest}
                </span>
              )}
            </h1>
          </div>

          <div className="order-4 mt-5 border-t border-ink pt-5 lg:mt-6 lg:border-0 lg:pt-0">
            {showModules && (
              <div className="mb-5 max-w-[524px]">
                <p className={label}>Versions</p>
                {moduleSwitch()}
              </div>
            )}
            {showColors && (
              <div className="mb-5">
                <p className={label}>Color {colors[color].name}</p>
                {colorSwatches()}
              </div>
            )}
            {(showModules || showColors) && <hr className={`mb-4 h-px border-0 ${office ? "bg-[#c9c9c9]" : "bg-ink/50"}`} />}
            <p className={label}>Description</p>
            <p className="mt-3 font-lexend text-[14px] font-light leading-[1.4] tracking-[0.56px] text-pretty text-ink/80">{productDescription(shown)}</p>
            <ProductPointers product={shown} className="mt-3" />
          </div>
        </div>

        {/* Outlined model name: upright beside the photo; on phones across the section's bottom edge */}
        <div aria-hidden className="order-5 mt-6 h-[72px] overflow-hidden text-center lg:order-none lg:row-span-2 lg:mt-0 lg:flex lg:h-auto lg:items-center lg:justify-center lg:overflow-visible">
          <p
            className={`font-lato text-[min(96px,calc((100vw-48px)/var(--n)/0.66))] font-bold leading-[0.95] whitespace-nowrap text-transparent [-webkit-text-stroke:1.5px_rgb(116_116_116/0.55)] lg:-rotate-90 lg:leading-none lg:[-webkit-text-stroke:1px_#1a1a1a] ${
              outlined.length <= 5 ? "lg:text-[104px]" : outlined.length <= 8 ? "lg:text-[84px]" : "lg:text-[60px]"
            }`}
            style={{ "--n": Math.max(outlined.length, 1) } as CSSProperties}
          >
            {outlined}
          </p>
        </div>

        {main && (
          <button
            type="button"
            aria-label={`Open the photos of ${shown.name}`}
            onClick={() => setViewer(0)}
            className={`relative order-2 mt-6 h-[min(86vw,440px)] cursor-zoom-in rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dragon lg:order-none lg:mt-10 lg:h-auto lg:min-h-[400px] ${
              office ? "max-lg:bg-[#f3f4f5]" : "max-lg:bg-product-tile"
            }`}
          >
            <Image key={main.src} src={main.src} alt={main.alt || shown.name} fill sizes="(max-width: 1023px) 90vw, 560px" preload className="object-contain drop-product max-lg:p-6" />
          </button>
        )}
        {photos.length > 1 && <ProductThumbs key={`${active}-${color}-${useOwn}`} photos={photos} onOpen={setViewer} className="order-3 mt-4 lg:order-none lg:mt-5 lg:mb-8" />}
      </div>

      {viewer !== null && <ProductLightbox images={photos} start={viewer} title={shown.name} onClose={() => setViewer(null)} />}
    </section>
  );
}
