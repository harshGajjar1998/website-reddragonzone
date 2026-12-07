"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Swatches } from "@/components/office/OfficeSpecHero";
import ProductActions from "@/components/product/ProductActions";
import ProductPointers from "@/components/product/ProductPointers";
import {
  categoryHref,
  type FeaturedHero as FeaturedHeroData,
  type GamingCategory,
  type GamingProduct,
} from "@/data/gaming";

/** "PRISM PRO M997" with model "M997" → ["PRISM PRO", "M997", ""]; the model part is shown in red. */
function splitName(name: string, model: string): [string, string, string] {
  const at = model ? name.indexOf(model) : -1;
  if (at <= 0) return [name, "", ""];
  return [name.slice(0, at).trim(), model, name.slice(at + model.length)];
}

// API: dynamic data – featured product header (via props)
/**
 * Gaming featured product header – Figma "TECHNICAL SPECIFICATIONS" (3245:1670, 1440×688):
 * breadcrumb, two-tone name, colour, description and the panel links on the silver background;
 * spotlight panel on the right with the dragon mark, outlined vertical model name, render and thumbnails.
 * Desktop only – on mobile ProductOverview opens the page.
 */
export default function FeaturedHero({
  hero,
  product,
  category,
}: {
  hero: FeaturedHeroData;
  product: GamingProduct;
  category: GamingCategory;
}) {
  const colors = product.colors ?? [];
  const [color, setColor] = useState(0);
  const [lead, model, rest] = splitName(product.name, hero.model);

  return (
    <section className="relative hidden overflow-hidden bg-silver lg:block">
      <div className="page-frame grid min-h-[688px] grid-cols-[600px_112px_minmax(0,1fr)_150px] gap-x-3 pr-20 pl-20">
        {/* Decoration: spotlight panel (bleeds to the viewport edge above 1440px) and dragon mark */}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-[1036px] right-[var(--page-bleed,0px)] overflow-clip">
          <div className="bg-hero-panel absolute inset-0" />
          <Image
            src="/images/home/dragon-head-logo.png"
            alt=""
            width={524}
            height={345}
            className="absolute bottom-0 left-[106px] h-[196px] w-[297px] object-cover opacity-35"
          />
        </div>
        {/* Spec column */}
        <div className="relative flex min-w-0 flex-col items-start pt-16 pb-12">
          {/* A long name ends in "…" */}
          <nav aria-label="Breadcrumb" className="w-full max-w-[600px]">
            <ol className="flex min-w-0 gap-[0.25em] font-lato text-[16px] leading-normal whitespace-nowrap text-ink/70">
              <li className="shrink-0">
                <Link href="/gaming" className="hover:text-dragon">
                  Gaming Products
                </Link>
                <span aria-hidden className="ml-[0.25em]">/</span>
              </li>
              <li className="shrink-0">
                <Link href={categoryHref(category)} className="hover:text-dragon">
                  Game {category.label}
                </Link>
                <span aria-hidden className="ml-[0.25em]">/</span>
              </li>
              <li aria-current="page" title={product.name} className="min-w-0 truncate">
                {product.name}
              </li>
            </ol>
          </nav>

          {/* Long names step down from 56px to 44px */}
          <h1 className={`mt-[13px] w-full font-lexend-exa font-semibold leading-[1.2] text-ink [overflow-wrap:anywhere] ${product.name.length <= 28 ? "text-[56px]" : "text-[44px]"}`}>
            {model ? (
              <>
                <span className="block">{lead}</span>
                <span className="block">
                  <span className="text-[#e01a22]">{model}</span>
                  {rest}
                </span>
              </>
            ) : (
              lead
            )}
          </h1>

          {colors.length > 0 && (
            <div className="mt-6">
              <p className="font-lexend text-[16px] font-medium leading-[1.2] text-ink">Color {colors[color].name}</p>
              <Swatches colors={colors} color={color} setColor={setColor} size="size-6" />
            </div>
          )}

          <hr className="mt-3 h-px w-full border-0 bg-ink" />

          <div className="mt-4 w-full">
            <p className="font-lexend text-[16px] font-medium leading-[1.2] text-ink">Description</p>
            <p className="mt-4 font-lexend text-[14px] font-light capitalize leading-[1.2] tracking-[0.84px] text-ink/75">
              {product.description ?? hero.description}
            </p>
            <ProductPointers product={product} className="mt-4 gap-4" />
            <ProductActions product={product} className="mt-4" />
          </div>
        </div>

        {/* Vertical outlined model name, in its own column so the photo never covers it */}
        <div aria-hidden className="relative flex items-center justify-center overflow-clip">
          <p className="-rotate-90 font-lato text-[104px] font-bold leading-none whitespace-nowrap text-transparent [-webkit-text-stroke:1px_#1a1a1a]">
            {hero.model}
          </p>
        </div>

        {/* Main photo frame: the whole product always fits inside it */}
        <div className="relative my-[50px] drop-hero-main">
          <Image src={hero.image.src} alt={hero.image.alt} fill sizes="480px" preload className="object-contain" />
        </div>

        <ul className="relative flex flex-col justify-center">
          {hero.thumbnails.slice(0, 3).map((t) => (
            <li key={t.src} className="relative aspect-square w-full shrink-0 drop-thumb">
              <Image src={t.src} alt={t.alt} fill sizes="150px" className="object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
