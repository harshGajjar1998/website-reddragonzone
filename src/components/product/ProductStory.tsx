"use client";

import Image from "next/image";
import { useState } from "react";
import { useChosenPhotos } from "@/components/product/ProductChoice";
import ProductLightbox from "@/components/product/ProductLightbox";
import type { GalleryImage, GamingProduct, StoryPhoto } from "@/data/gaming";
import { taglineText } from "@/data/productFacts";

type Photo = Pick<GalleryImage, "src" | "width" | "height" | "alt">;
type Row = { kind: "banner" | "photo" | "tile"; photos: Photo[] };

/** Rows of `n`; a leftover photo is spread over the rows, so none sits alone beside rows of small ones. */
function rowsOf(photos: Photo[], n: number): Photo[][] {
  const count = Math.ceil(photos.length / n);
  const rows: Photo[][] = [];
  for (let r = 0, at = 0; r < count; r++) {
    const size = Math.floor(photos.length / count) + (r < photos.length % count ? 1 : 0);
    rows.push(photos.slice(at, at + size));
    at += size;
  }
  return rows;
}

/**
 * A wide banner, a row of photos, a wide banner, a row… Lifestyle photos go two to a row, feature photos three.
 * With fewer than three of them, product photos and the cut-outs the hero shows only small fill the rows.
 */
function arrange(story: StoryPhoto[], cutouts: Photo[]): Row[] {
  const of = (kind: StoryPhoto["kind"]) => story.filter((s) => s.kind === kind);
  const rows = [...rowsOf(of("lifestyle"), 2), ...rowsOf(of("feature"), 3)].map((photos): Row => ({ kind: "photo", photos }));
  if (of("lifestyle").length + of("feature").length < 3) {
    const plain = of("product");
    const small = cutouts.slice(1);
    const tiles = cutouts.length > 3 ? [...small, ...plain] : [...plain, ...small];
    rows.push(...rowsOf(tiles.slice(0, 6), 3).map((photos): Row => ({ kind: "tile", photos })));
  }
  const banners = of("banner").map((b): Row => ({ kind: "banner", photos: [b] }));
  return [...rows.flatMap((row, i) => (banners[i] ? [banners[i], row] : [row])), ...banners.slice(rows.length)];
}

// API: dynamic data – the product's lifestyle, feature and banner photos (via props)
/** The photos below the hero, each whole in its own shape (never cropped); a click opens the viewer. */
export default function ProductStory({ product, heading = true }: { product: GamingProduct; /** Off on showcase pages, which have their own */ heading?: boolean }) {
  const [viewer, setViewer] = useState<number | null>(null);
  const office = product.range === "office";
  const { story, cutouts } = useChosenPhotos(product);
  const rows = arrange(story, heading ? cutouts : []);
  if (!rows.length) return null;
  const all = rows.flatMap((r) => r.photos);

  return (
    <section className={office ? "bg-white" : "bg-silver-mobile lg:bg-silver"}>
      <div className="page-frame px-4 pt-12 pb-14 lg:px-20 lg:pt-[72px] lg:pb-20">
        {heading && (
          <div className="mb-8 text-center lg:mb-12">
            <h2 className="font-lexend-exa text-[28px] font-medium leading-[1.2] text-[#444] lg:text-[40px]">
              Designed for <span className="text-crimson">{office ? "Work" : "Gamers"}</span>
              <br />
              Built for <span className="text-crimson">{office ? "Comfort" : "Performance"}</span>
            </h2>
            {product.tagline && (
              <p className="mx-auto mt-3.5 max-w-[760px] font-lexend text-[16px] font-light leading-[1.5] text-[#555]">{taglineText(product.tagline)}</p>
            )}
          </div>
        )}
        <div className="flex flex-col gap-3 lg:gap-4">
          {rows.map((row) => {
            // Two photos stack on phones, so they stay large
            const stacks = row.kind === "photo" && row.photos.length === 2;
            return (
              <div key={row.photos[0].src} className={`flex justify-center gap-3 lg:gap-4 ${stacks ? "max-sm:flex-col" : ""}`}>
                {row.photos.map((photo) => {
                  const ratio = row.kind === "tile" ? 1 : photo.width / photo.height;
                  const alone = row.kind !== "banner" && row.photos.length === 1;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      aria-label={`View larger: ${photo.alt}`}
                      onClick={() => setViewer(all.indexOf(photo))}
                      className={`relative block min-w-0 cursor-zoom-in overflow-hidden rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dragon ${
                        row.kind === "tile" ? (office ? "bg-[#f3f3f4]" : "bg-white/70") : ""
                      } ${stacks ? "max-sm:w-full max-sm:flex-none!" : ""}`}
                      style={{ aspectRatio: ratio, flex: alone ? "0 1 640px" : `${ratio} 1 0` }}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes={
                          row.kind === "banner"
                            ? "(max-width: 1439px) 95vw, 1280px"
                            : row.photos.length === 3
                              ? "(max-width: 1439px) 32vw, 420px"
                              : "(max-width: 639px) 92vw, 640px"
                        }
                        className={`object-contain ${row.kind === "tile" ? "p-[8%]" : ""}`}
                      />
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      {viewer !== null && <ProductLightbox images={all} start={viewer} title={product.name} whole onClose={() => setViewer(null)} />}
    </section>
  );
}
