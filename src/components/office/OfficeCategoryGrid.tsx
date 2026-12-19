import Image from "next/image";
import Link from "next/link";
import CenteredHeading from "@/components/gaming/CenteredHeading";
import RevealOnView from "@/components/ui/RevealOnView";
import type { OfficeTile } from "@/data/office";
import { piece } from "@/lib/motion";

const TILE_BG = "/images/gaming/categories/tile-bg.png";

/**
 * Figma fills the short tiles with the pattern rotated 90° and cropped
 * (imageTransform). These CSS matrices map the 3000×2000 image onto the 632×248 tile.
 */
const SHORT_TILE_BG = [
  "matrix(0, -0.442876, 0.44288, 0, -0.108, 854.26)",
  "matrix(0, -0.315999, 0.3865, 0, 0, 598)",
];

function Browse({ href, label, size, delay }: { href: string; label: string; size: "lg" | "sm"; delay: number }) {
  return (
    <Link
      href={href}
      aria-label={`Browse ${label}`}
      style={piece("bottom", delay)}
      className={`piece group flex items-center gap-4 font-lexend-deca font-medium uppercase tracking-[1px] text-dragon ${
        size === "lg" ? "text-[24px] leading-normal" : "text-[20px] leading-[1.25]"
      }`}
    >
      Browse
      <Image
        src="/icons/arrow-circle-right.svg"
        alt=""
        width={size === "lg" ? 48 : 32}
        height={size === "lg" ? 48 : 32}
        className="transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}

/** Photo frame of a tile: the whole product always fits inside it, whatever image the CMS supplies. */
function TileArt({ src, label, sizes, className, delay }: { src: string; label: string; sizes: string; className: string; delay: number }) {
  return (
    <div className={`piece card-art pointer-events-none relative ${className}`} style={piece("right", delay)}>
      <Image src={src} alt={`Redragon office ${label.toLowerCase()}`} fill sizes={sizes} className="object-contain" />
    </div>
  );
}

const ghostWord = "piece pointer-events-none absolute font-gotham font-black leading-[1.2] whitespace-nowrap";

/** One 632×248 tile (Keyboards / Combo): copy column and photo frame side by side. The copy sits at the bottom, clear of the ghost word. */
function ShortTile({ tile, bg, delay }: { tile: OfficeTile; bg: string; delay: number }) {
  return (
    <div className="group/card relative grid h-[248px] grid-cols-[minmax(0,1fr)_300px] overflow-clip border border-black">
      {/* Wrapped: the pattern's own transform would clash with the entrance */}
      <div aria-hidden className="piece absolute inset-0" style={piece("bottom", delay)}>
        <Image
          src={TILE_BG}
          alt=""
          width={3000}
          height={2000}
          className="absolute left-0 top-0 h-[2000px] w-[3000px] max-w-none origin-top-left opacity-60"
          style={{ transform: bg }}
        />
      </div>
      <p aria-hidden className={`${ghostWord} left-[-10px] -top-5 text-[120px] text-[#b6b6b6]/50`} style={piece("left", delay + 100)}>
        {tile.ghost}
      </p>
      <div className="relative flex min-w-0 flex-col items-start justify-end gap-2 pb-6 pl-10">
        <h3 className="piece font-lexend-deca text-[40px] font-medium leading-[1.2] text-ink" style={piece("bottom", delay + 250)}>
          {tile.label}
        </h3>
        <Browse href={`/office/${tile.slug}`} label={tile.label} size="lg" delay={delay + 320} />
      </div>
      <TileArt src={tile.art.src} label={tile.label} sizes="300px" className="m-5" delay={delay + 200} />
    </div>
  );
}

/** 208px mobile tile – the pattern is turned 180° on every tile after the first. */
function MobileTile({ tile, flip, delay }: { tile: OfficeTile; flip: boolean; delay: number }) {
  // API: dynamic data – office category tile image, mobile (via props)
  const src = tile.mobileArt?.src ?? tile.art.src;
  return (
    <li className="group/card relative grid h-[208px] grid-cols-[minmax(0,1fr)_48%] overflow-clip border border-[#696969]">
      <div aria-hidden className={`piece absolute inset-0 bg-white ${flip ? "-scale-100" : ""}`} style={piece("bottom", delay)}>
        <Image src="/images/home/office-pattern-bg.png" alt="" fill sizes="100vw" className="object-cover object-[50%_9.3%] opacity-40" />
      </div>
      <p aria-hidden className={`${ghostWord} left-[-9px] top-[23px] text-[88px] tracking-[-0.88px] text-[#bababa]`} style={piece("left", delay + 100)}>
        {tile.ghost === "Mice" ? "MICE" : tile.ghost}
      </p>
      <div className="relative flex min-w-0 flex-col items-start justify-end gap-1 pb-5 pl-4">
        <h3 className="piece font-lexend-deca text-[20px] font-medium leading-[1.2] text-ink" style={piece("bottom", delay + 250)}>
          {tile.label}
        </h3>
        <Browse href={`/office/${tile.slug}`} label={tile.label} size="sm" delay={delay + 320} />
      </div>
      <TileArt src={src} label={tile.label} sizes="50vw" className="my-3 mr-3" delay={delay + 200} />
    </li>
  );
}

// API: dynamic data – office category tiles (via props)
/**
 * Figma "Desktop - 8" (Office landing page) – one tall + two short category tiles (1440×800). Like the gaming
 * category tiles, they assemble when scrolled into view and their art zooms on hover.
 */
export default function OfficeCategoryGrid({ tall, short }: { tall: OfficeTile; short: [OfficeTile, OfficeTile] }) {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mobile-frame pt-16 lg:hidden">
        <CenteredHeading compact title="Office Category" subtitle="Which gear type are you looking for?" />
        <RevealOnView className="mt-[29px]">
          <ul>
            {[tall, ...short].map((tile, i) => (
              <MobileTile key={tile.slug} tile={tile} flip={i > 0} delay={i * 100} />
            ))}
          </ul>
        </RevealOnView>
      </div>

      <div className="page-frame hidden px-20 pt-20 pb-20 lg:block">
        <CenteredHeading title="Office Category" subtitle="Which gear type are you looking for?" />

        <RevealOnView className="mt-12 grid grid-cols-2 gap-4">
          {/* Tall tile (632×512) */}
          <div className="group/card relative grid h-[512px] grid-cols-[minmax(0,1fr)_340px] overflow-clip border border-black">
            <div aria-hidden className="piece absolute inset-0" style={piece("bottom", 0)}>
              <Image src={TILE_BG} alt="" fill sizes="632px" className="object-cover opacity-60" />
            </div>
            <p aria-hidden className={`${ghostWord} left-[-18px] top-10 text-[152px] text-[#b6b6b6]/50`} style={piece("left", 100)}>
              {tall.ghost}
            </p>
            <div className="relative flex min-w-0 flex-col items-start justify-end gap-2 pb-12 pl-[38px]">
              <h3 className="piece font-lexend-deca text-[40px] font-medium leading-[1.2] text-ink" style={piece("bottom", 250)}>
                {tall.label}
              </h3>
              <Browse href={`/office/${tall.slug}`} label={tall.label} size="lg" delay={320} />
            </div>
            <TileArt src={tall.art.src} label={tall.label} sizes="340px" className="my-12 mr-6" delay={200} />
          </div>

          <div className="flex flex-col gap-4">
            {short.map((tile, i) => (
              <ShortTile key={tile.slug} tile={tile} bg={SHORT_TILE_BG[i]} delay={(i + 1) * 120} />
            ))}
          </div>
        </RevealOnView>
      </div>
    </section>
  );
}
