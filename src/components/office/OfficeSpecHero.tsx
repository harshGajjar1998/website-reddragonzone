"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ProductActions from "@/components/product/ProductActions";
import ProductPointers from "@/components/product/ProductPointers";
import { categoryHref, type GamingCategory, type GamingProduct } from "@/data/gaming";

const Q = "/images/office/products/bm4195";

type SwatchProps = { colors: { name: string; hex: string }[]; color: number; setColor: (i: number) => void };

export function Swatches({ colors, color, setColor, size }: SwatchProps & { size: string }) {
  return (
    <div role="radiogroup" aria-label="Color" className="mt-2 flex gap-2">
      {colors.map((c, i) => (
        <button
          key={c.name}
          type="button"
          role="radio"
          aria-checked={i === color}
          aria-label={c.name}
          onClick={() => setColor(i)}
          className={`${size} cursor-pointer rounded-full ${i === color ? "ring-1 ring-ink/40 ring-offset-2" : ""}`}
          style={{ background: c.hex }}
        />
      ))}
    </div>
  );
}

/** Mobile – Figma "Spice detal" screen 1: breadcrumb, name, swipeable renders, colour + description. */
function MobileSpecHero({
  product,
  category,
  ...swatches
}: { product: GamingProduct; category: GamingCategory } & SwatchProps) {
  const hero = product.featured!.hero;
  const shots = [
    { src: product.image.src, alt: product.name, cover: true },
    ...hero.thumbnails.map((t) => ({ src: t.src, alt: t.alt, cover: false })),
  ];
  const { colors, color } = swatches;

  return (
    <div className="mobile-frame pt-10 lg:hidden">
      <div className="px-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-x-[0.25em] font-lato text-[14px] leading-normal text-ink/80">
            <li>
              <Link href="/office">Office Products</Link> <span aria-hidden>/</span>
            </li>
            <li>
              <Link href={categoryHref(category)}>Office {category.label}</Link> <span aria-hidden>/</span>
            </li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>
        <h1 className="mt-2 font-lexend-exa text-[32px] font-semibold leading-[1.2] text-ink [overflow-wrap:anywhere]">{product.name}</h1>
      </div>

      <ul
        aria-label="Product images"
        className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {shots.map((s, i) => (
          <li key={s.src} className="relative h-[320px] w-[95%] max-w-[344px] shrink-0 snap-start bg-[#f6f6f6]">
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(max-width: 640px) 88vw, 344px"
              preload={i === 0}
              className={s.cover ? "object-cover" : "object-contain p-6"}
            />
          </li>
        ))}
      </ul>

      <div className="px-4">
        <hr className="mt-[25px] border-0 border-t border-ink" />
        {colors.length > 0 && (
          <div className="mt-[18px]">
            <p className="font-lexend text-[16px] font-medium leading-[1.2] text-ink">Color {colors[color].name}</p>
            <Swatches {...swatches} size="size-6" />
          </div>
        )}
        <p className="mt-4 font-lexend text-[16px] font-medium leading-[1.2] text-ink">Description</p>
        <p className="mt-2.5 font-lexend text-[14px] font-light capitalize leading-[18px] tracking-[0.84px] text-ink/75">
          {product.description ?? product.tagline}
        </p>
        <ProductPointers product={product} className="mt-5 gap-5" />
        <ProductActions product={product} className="mt-6" />
      </div>

      {/* Outlined model name, cropped by the section edge */}
      <div aria-hidden className="mt-3 h-[72px] overflow-hidden px-[13px]">
        <p className="font-lato text-[96px] font-bold leading-[1.1] tracking-[-1.92px] whitespace-nowrap text-transparent [-webkit-text-stroke:1.675px_rgb(116_116_116/0.35)]">
          {hero.model}
        </p>
      </div>
    </div>
  );
}

// API: dynamic data – office product + category (via props)
/**
 * Office featured product hero (Figma "TECHNICAL SPECIFICATIONS", 1440×688):
 * spec column on the left, spotlight panel with outlined model name, render and thumbnails.
 */
/** Title size by name length: the design's 56px fits about 12 characters on one line of the 600px column;
 *  longer names step down so they take at most two short lines and the column stays inside the 688px hero. */
function titleSize(name: string) {
  const n = name.length;
  return n <= 12 ? "text-[56px]" : n <= 18 ? "text-[44px]" : "text-[36px]";
}

export default function OfficeSpecHero({ product, category }: { product: GamingProduct; category: GamingCategory }) {
  const hero = product.featured!.hero;
  const colors = product.colors ?? [];
  const [color, setColor] = useState(0);

  return (
    <section className="overflow-hidden bg-white">
      <MobileSpecHero product={product} category={category} colors={colors} color={color} setColor={setColor} />

      <div className="page-frame hidden min-h-[688px] grid-cols-[600px_104px_minmax(0,1fr)_190px] gap-x-3 pr-[69px] pl-20 lg:grid">
        {/* Decoration: spotlight panel, the faint outlined wordmark and logo */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
          <Image src={`${Q}/hero-panel.png`} alt="" width={830} height={1376} preload className="absolute left-[1025px] top-0 h-full w-[415px] max-w-none" />
          <p className="absolute bottom-[-35px] left-[76px] font-lato text-[128px] font-bold leading-none tracking-[-5.12px] whitespace-nowrap text-transparent [-webkit-text-stroke:1.675px_rgb(116_116_116/0.15)]">
            {hero.model}
          </p>
          <Image src="/brand/redragon-logo-office.png" alt="" width={236} height={261} className="absolute bottom-0 left-[1204px] h-[261px] w-[236px] max-w-none object-cover opacity-5" />
        </div>

        {/* Spec column: one top-to-bottom stack, so a long product name wraps and pushes the colours and
            description down. Spacing matches the design: breadcrumb 120, title 152, colours 235, rule 302, description 318. */}
        <div className="relative flex min-w-0 flex-col pt-[120px] pb-12">
          {/* A long name ends in "…"; the full name is the title below */}
          <nav aria-label="Breadcrumb">
            <ol className="flex min-w-0 gap-[0.25em] font-lato text-[16px] leading-normal whitespace-nowrap text-ink/70">
              <li className="shrink-0">
                <Link href="/office" className="hover:text-dragon">
                  Office Products
                </Link>
                <span aria-hidden className="ml-[0.25em]">/</span>
              </li>
              <li className="shrink-0">
                <Link href={categoryHref(category)} className="hover:text-dragon">
                  Office {category.label}
                </Link>
                <span aria-hidden className="ml-[0.25em]">/</span>
              </li>
              <li aria-current="page" title={product.name} className="min-w-0 truncate">
                {product.name}
              </li>
            </ol>
          </nav>

          <h1 className={`-ml-1 mt-2 font-lexend-exa font-semibold leading-[1.2] text-ink [overflow-wrap:anywhere] ${titleSize(product.name)}`}>
            {product.name}
          </h1>

          <div className="mt-4 min-h-[51px]">
            {colors.length > 0 && (
              <>
                <p className="font-lexend text-[16px] font-medium leading-[1.2] text-ink">Color {colors[color].name}</p>
                <Swatches colors={colors} color={color} setColor={setColor} size="size-6" />
              </>
            )}
          </div>

          <hr className="mt-4 h-[1.5px] w-full border-0 bg-ink/50" />

          <div className="mt-4 w-full">
            <p className="font-lexend text-[16px] font-medium leading-[1.2] text-ink">Description</p>
            <p className="mt-2 font-lexend text-[14px] font-light capitalize leading-[1.2] tracking-[0.84px] text-ink/75">
              {product.description ?? product.tagline}
            </p>
            <ProductPointers product={product} className="mt-4 gap-4" />
            <ProductActions product={product} className="mt-4" />
          </div>
        </div>

        {/* Vertical outlined model name, in its own column so the photo never covers it */}
        <div aria-hidden className="relative flex items-center justify-center overflow-clip">
          <p className="-rotate-90 font-lato text-[96px] font-bold leading-none whitespace-nowrap text-transparent [-webkit-text-stroke:1px_#1a1a1a]">
            {hero.model}
          </p>
        </div>

        {/* Photo frame: 48px clear of the section's top and bottom edges; any CMS image fits inside */}
        <div className="relative my-12">
          <Image src={hero.image.src} alt={hero.image.alt} fill sizes="460px" preload className="object-contain" />
        </div>

        <ul className="relative flex flex-col justify-center">
          {hero.thumbnails.slice(0, 3).map((t, i) => (
            <li key={t.src} className={`relative h-[224px] w-full ${i > 0 ? "-mt-[74px]" : ""}`}>
              <Image src={t.src} alt={t.alt} fill sizes="190px" className="object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
