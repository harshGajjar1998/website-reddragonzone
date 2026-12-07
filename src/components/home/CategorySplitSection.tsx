import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import BrowseLink from "@/components/ui/BrowseLink";
import RevealOnView from "@/components/ui/RevealOnView";
import type { HomeSplit } from "@/data/home";
import { cq } from "@/lib/mobile";

/** Entrance stagger for `.enter-*` pieces (globals.css) */
const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

type PanelCopyProps = { title: string; description: string; href: string };

/** Desktop panel copy: title at the top, the rule, text and link anchored lower down (Figma rule at y≈452). */
function PanelCopy({ title, description, href }: PanelCopyProps) {
  return (
    <div className="flex h-full min-w-0 flex-col pt-[180px] pb-[200px]">
      <h2 className="font-lexend-deca text-[40px] font-medium leading-[1.2] text-ink">{title}</h2>
      <div className="mt-auto flex max-w-[230px] flex-col items-start">
        <Image src="/icons/red-line.svg" alt="" width={87} height={2} />
        <p className="mt-4 font-lexend-deca text-[16px] font-light leading-[1.4] tracking-[0.48px] text-ink/90">
          {description}
        </p>
        <BrowseLink href={href} className="mt-4" />
      </div>
    </div>
  );
}

/** Desktop photo frame: a square in the panel's right column, centred on the panel's height. */
function PanelArt({ src, alt, shadow }: { src: string; alt: string; shadow: string }) {
  return (
    <div className="relative aspect-square w-full self-center">
      <Image src={src} alt={alt} fill sizes="360px" className={`object-contain ${shadow}`} />
    </div>
  );
}

/** Mobile panel copy (Figma screen 2: title y79, rule y198, text y210, browse y288). */
function MobilePanelCopy({ title, description, href }: { title: string; description: string; href: string }) {
  return (
    <div className="relative flex min-w-0 flex-col items-start">
      <h2 className="ml-2 font-lexend-deca text-[32px] font-medium leading-[1.2] text-ink">{title}</h2>
      <Image src="/icons/red-line.svg" alt="" width={87} height={2} className="mt-[80px] ml-px" />
      <p className="mt-[10px] font-lexend-deca text-[16px] font-light leading-[1.4] tracking-[0.48px] text-ink/90">
        {description}
      </p>
      <Link
        href={href}
        className="group mt-3 inline-flex items-center gap-4 font-lexend-deca text-[20px] font-semibold uppercase leading-[1.25] text-dragon"
      >
        Browse
        <Image
          src="/icons/arrow-circle-right.svg"
          alt=""
          width={32}
          height={32}
          className="transition-transform group-hover:translate-x-1"
        />
      </Link>
    </div>
  );
}

/** Mobile panel: copy column and a square photo frame side by side; decorations sit behind, clipped by the panel. */
const mobilePanel = "relative grid grid-cols-[minmax(0,1fr)_minmax(0,46%)] items-center gap-2 overflow-clip px-4 pt-[79px] pb-12";

function MobileArt({ src, alt, shadow }: { src: string; alt: string; shadow: string }) {
  return (
    <div className="enter-right relative aspect-square w-full" style={delay(250)}>
      <Image src={src} alt={alt} fill sizes="(max-width: 640px) 46vw, 290px" className={`object-contain ${shadow}`} />
    </div>
  );
}

/** Oversized background word behind each desktop panel (decoration; clipped by its panel) */
const ghost =
  "pointer-events-none absolute left-[24px] top-[104px] font-gotham text-[153px] font-bold leading-[1.2] tracking-[4.59px] whitespace-nowrap";

const mobileGhost = "absolute font-gotham font-bold leading-[1.2] tracking-[0.03em] whitespace-nowrap";

/** Mobile – the two panels stacked (Figma "Home Mobile version" screen 2, 390×800). */
function MobileSplit({ gaming, office }: HomeSplit) {
  return (
    <div className="overflow-hidden bg-silver-mobile lg:hidden">
      {/* ---------- Gaming ---------- */}
      <div className="mobile-frame">
        <RevealOnView className={mobilePanel}>
          {/* Wrapped: the image's opacity utility would override the entrance's hidden state */}
          <div className="enter-bottom absolute" style={{ left: cq(1), bottom: 0, width: cq(186), height: cq(123) }}>
            <Image
              src="/images/home/dragon-head-logo.png"
              alt=""
              width={1024}
              height={676}
              className="size-full object-cover opacity-40 mix-blend-screen"
            />
          </div>
          <p
            aria-hidden
            className={`${mobileGhost} enter-left text-white/50`}
            style={{ left: cq(8), top: cq(40), fontSize: cq(96), ...delay(100) }}
          >
            {gaming.ghost}
          </p>
          <MobilePanelCopy title={gaming.title} description={gaming.description} href={gaming.href} />
          <MobileArt src={gaming.image.src} alt={gaming.image.alt} shadow="drop-gaming-mouse" />
        </RevealOnView>
      </div>

      {/* ---------- Office (its backdrop spans the full width on tablets) ---------- */}
      <div className="overflow-hidden bg-[linear-gradient(202.93deg,#f0f0f0_4.6171%,#ffffff_86.213%)]">
        <div className="mobile-frame">
          <RevealOnView className={mobilePanel}>
            <Image
              src="/images/home/office-pattern-bg.png"
              alt=""
              width={3000}
              height={2000}
              className="absolute top-0 h-full max-w-none -scale-y-100 object-cover opacity-40"
              style={{ left: cq(-105), width: cq(600) }}
            />
            <Image
              src="/images/home/r-logo-office.png"
              alt=""
              width={927}
              height={1024}
              className="enter-bottom absolute bottom-0 left-0 object-cover"
              style={{ width: cq(112), height: cq(124) }}
            />
            <p
              aria-hidden
              className={`${mobileGhost} enter-left text-[rgba(182,182,182,0.5)]`}
              style={{ left: cq(8), top: cq(40), fontSize: cq(96), ...delay(100) }}
            >
              {office.ghost}
            </p>
            <MobilePanelCopy title={office.title} description={office.description} href={office.href} />
            <MobileArt src={office.image.src} alt={office.image.alt} shadow="drop-office-mouse" />
          </RevealOnView>
        </div>
      </div>
    </div>
  );
}

// API: dynamic data – Gaming / Office panels – titles, descriptions, links, images (CMS homepage "Gaming / Office" section)
/**
 * Figma "Section 9" – Gaming / Office split (1440×800). Each photo sits in a frame right of its copy column,
 * 24px clear of the divider and the panel edge, so the whole product (mouse and receiver) always shows.
 * On first view the ghost words slide in from the left, the mice from the right and the watermarks rise.
 */
export default function CategorySplitSection({ split }: { split: HomeSplit }) {
  const { gaming, office } = split;
  return (
    <section className="overflow-hidden lg:bg-silver">
      <MobileSplit {...split} />
      <RevealOnView className="page-frame hidden h-[800px] lg:grid lg:grid-cols-2">
        {/* ---------- Gaming (left) ---------- */}
        <div className="relative grid grid-cols-[minmax(0,1fr)_344px] gap-6 overflow-clip pr-6 pl-[120px]">
          {/* Decoration: dragon watermark and ghost word (wrapped: an opacity utility would override the entrance) */}
          <div aria-hidden className="enter-bottom absolute bottom-0 left-[5px] h-[345px] w-[524px]">
            <Image src="/images/home/dragon-head-logo.png" alt="" width={524} height={345} className="size-full object-cover opacity-35 mix-blend-screen" />
          </div>
          <p aria-hidden className={`${ghost} enter-left text-white/50`} style={delay(100)}>
            {gaming.ghost}
          </p>
          <div className="relative h-full">
            <PanelCopy title={gaming.title} description={gaming.description} href={gaming.href} />
          </div>
          <div className="enter-right relative flex" style={delay(250)}>
            <PanelArt src={gaming.image.src} alt={gaming.image.alt} shadow="drop-gaming-mouse" />
          </div>
        </div>

        {/* ---------- Office (right; its backdrop runs to the window edge on wide screens) ---------- */}
        <div className="relative grid grid-cols-[minmax(0,1fr)_360px] gap-6 border-l-2 border-[#5b5b5b] pr-6 pl-[88px]">
          <div aria-hidden className="absolute inset-y-0 left-0 right-[var(--page-bleed,0px)] overflow-clip bg-[linear-gradient(202.93deg,#f0f0f0_4.6171%,#ffffff_86.213%)]">
            <Image src="/images/home/office-pattern-bg.png" alt="" width={1522.5} height={1015} className="absolute bottom-0 left-0 h-[1015px] w-[1522.5px] max-w-none -scale-y-100 object-cover opacity-40" />
            {/* R watermark – the PNG already carries the 5% tint in its alpha */}
            <Image src="/images/home/r-logo-office.png" alt="" width={294} height={325} className="enter-bottom absolute bottom-0 left-0 h-[325px] w-[294px] object-cover" style={delay(150)} />
            <p className={`${ghost} enter-left text-[rgba(182,182,182,0.5)]`} style={delay(250)}>
              {office.ghost}
            </p>
          </div>
          <div className="relative h-full">
            <PanelCopy title={office.title} description={office.description} href={office.href} />
          </div>
          <div className="enter-right relative flex" style={delay(400)}>
            <PanelArt src={office.image.src} alt={office.image.alt} shadow="drop-office-mouse" />
          </div>
        </div>
      </RevealOnView>
    </section>
  );
}
