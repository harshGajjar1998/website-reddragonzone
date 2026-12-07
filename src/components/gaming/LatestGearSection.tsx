"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { LatestItem } from "@/data/gaming";
import CenteredHeading from "./CenteredHeading";

/** A static stage layer, positioned in the 1440×800 section */
export type StageLayer = { src: string; left: number; top: number; w: number; h: number; opacity?: number };

export type LatestStage = {
  /** Panels + outlines drawn behind the products */
  back: StageLayer[];
  /** Glow drawn between the side products and the centre product */
  glow: StageLayer;
};

const G = "/images/gaming/latest";

/** Gaming stage – gridded panels with red outlines and a blurred red glow */
const gamingStage: LatestStage = {
  back: [
    { src: `${G}/stage-left.png`, left: 115.33, top: 167.69, w: 558.84, h: 524.58, opacity: 0.7 },
    { src: `${G}/stage-right.png`, left: 765.81, top: 167.69, w: 558.84, h: 524.58, opacity: 0.7 },
    { src: `${G}/frame-left.svg`, left: 139.25, top: 198.43, w: 541.644, h: 463.1 },
    { src: `${G}/frame-right.svg`, left: 759.08, top: 198.43, w: 541.644, h: 463.1 },
  ],
  glow: { src: `${G}/glow.svg`, left: 471, top: 181, w: 498, h: 498 },
};

function Layer({ layer }: { layer: StageLayer }) {
  return (
    <Image
      src={layer.src}
      alt=""
      width={layer.w}
      height={layer.h}
      className="pointer-events-none absolute max-w-none"
      style={{ left: layer.left, top: layer.top, width: layer.w, height: layer.h, opacity: layer.opacity }}
    />
  );
}

type Slot = "left" | "center" | "right" | "away";
/** A photo frame on the stage, in CSS lengths (px on the 1440 desktop canvas, % of the stage box on phones) */
type Frame = { left: string; top: string; width: string; height: string };
type Frames = Record<Exclude<Slot, "away">, Frame>;

const px = (left: number, top: number, w: number, h: number): Frame => ({ left: `${left}px`, top: `${top}px`, width: `${w}px`, height: `${h}px` });
const pc = (left: number, top: number, w: number, h: number): Frame => ({ left: `${left}%`, top: `${top}%`, width: `${w}%`, height: `${h}%` });

/** Desktop frames on the 1440×800 section: the centre product between the stage panels, its neighbours either side */
const DESKTOP: Frames = { left: px(335, 333, 231, 194), center: px(530, 196, 380, 460), right: px(874, 333, 231, 194) };
/** Phone frames, in % of the stage box: the centre product large, its neighbours small at the edges */
const MOBILE: Frames = { left: pc(2, 34, 22, 30), center: pc(22, 4, 56, 88), right: pc(76, 34, 22, 30) };

const slotOf = (i: number, index: number, count: number): Slot => {
  const d = (i - index + count) % count;
  return d === 0 ? "center" : d === 1 ? "right" : d === count - 1 ? "left" : "away";
};

/**
 * Each product is one photo that moves between three frames; it always fits inside its frame
 * (`object-contain`). The one arriving in the centre grows, the one leaving shrinks, side products are
 * softly blurred, and an item wrapping from one side to the other fades in at its new frame instead of
 * flying across the stage.
 */
function StageItems({ items, index, frames, glow }: { items: LatestItem[]; index: number; frames: Frames; glow?: StageLayer }) {
  const count = items.length;
  // Remember the index we're animating from, to spot items wrapping round
  const [shownIndex, setShownIndex] = useState(index);
  const [fromIndex, setFromIndex] = useState(index);
  if (index !== shownIndex) {
    setFromIndex(shownIndex);
    setShownIndex(index);
  }

  return (
    <>
      {glow && (
        <div className="pointer-events-none absolute inset-0 z-10">
          <Layer layer={glow} />
        </div>
      )}
      {items.map((item, i) => {
        const slot = slotOf(i, index, count);
        const from = slotOf(i, fromIndex, count);
        const wraps = from !== slot && from !== "center" && slot !== "center";
        const frame = frames[slot === "away" ? "center" : slot];
        return (
          <div
            key={i}
            aria-hidden={slot !== "center"}
            className={`pointer-events-none absolute ${slot === "center" ? "z-20" : "z-0"} ${
              wraps
                ? "motion-safe:animate-[fade-in_700ms_ease-out]"
                : "transition-[left,top,width,height,opacity,filter] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
            } ${slot === "away" ? "opacity-0" : ""} ${slot === "left" || slot === "right" ? "blur-[1px]" : ""}`}
            style={frame}
          >
            <Image
              src={item.center.src}
              alt={slot === "center" ? (item.center.alt ?? item.name) : ""}
              fill
              sizes={slot === "center" ? "400px" : "240px"}
              className={`object-contain ${item.center.shadow ?? ""}`}
            />
          </div>
        );
      })}
    </>
  );
}

type LatestGearSectionProps = {
  items: LatestItem[];
  stage?: LatestStage;
  /** Office: white section with dark product name */
  light?: boolean;
};

// API: dynamic data – "The Latest" products (via props)
/** Figma "The Latest gaming" (1440×800) – centre stage carousel with the neighbours peeking. */
export default function LatestGearSection({ items, stage = gamingStage, light }: LatestGearSectionProps) {
  const count = items.length;
  const [index, setIndex] = useState(0);
  const go = (step: number) => setIndex((i) => (i + step + count) % count);
  const current = items[index];
  const touchX = useRef<number | null>(null);

  const caption = (dark: boolean) => (
    <div aria-live="polite" className="relative z-30 flex flex-col items-center px-4 text-center">
      <h3 className={`font-lexend-deca text-[24px] font-medium leading-[1.2] tracking-[-0.48px] ${dark ? "text-white" : "text-ink"}`}>
        {current.name.trim()}
      </h3>
      <Link
        href={current.href}
        className="mt-2 font-lexend-deca text-[16px] font-medium uppercase leading-normal tracking-[1px] text-dragon hover:underline"
      >
        Learn more
      </Link>
    </div>
  );

  return (
    <section
      className={`overflow-hidden ${light ? "bg-white" : "bg-silver-mobile lg:bg-silver"}`}
      aria-roledescription="carousel"
      aria-label="The latest gear"
    >
      {/* Mobile: heading, the stage box (three photo frames), the caption and the dots, in flow */}
      <div
        className="mobile-frame touch-pan-y pt-[72px] pb-12 lg:hidden"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <CenteredHeading compact title="The Latest" subtitle="Explore our new collection gear!" />
        <div className="relative mx-4 mt-8 aspect-[358/420]">
          <StageItems items={items} index={index} frames={MOBILE} />
        </div>
        <div className="mt-6">{caption(false)}</div>
        {count > 1 && (
          <div className="mt-6 flex justify-center gap-3">
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show ${item.name.trim()}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`size-4 cursor-pointer rounded-full ${i === index ? "bg-dragon" : "border border-[#151c21]"}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Desktop: a fixed 1440×800 stage; the panels and glow are decoration, the products sit in fixed frames */}
      <div className="page-frame hidden h-[800px] flex-col items-center pt-[72px] lg:flex">
        <CenteredHeading title="The Latest" subtitle="Explore our new collection gear!" />
        {stage.back.map((layer) => (
          <Layer key={layer.src} layer={layer} />
        ))}
        <StageItems items={items} index={index} frames={DESKTOP} glow={stage.glow} />

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous product"
              onClick={() => go(-1)}
              className="absolute left-[266px] top-[402px] z-30 cursor-pointer transition-transform hover:-translate-x-1"
            >
              <Image src="/icons/arrow-long-red.svg" alt="" width={56} height={56} className="rotate-90" />
            </button>
            <button
              type="button"
              aria-label="Next product"
              onClick={() => go(1)}
              className="absolute left-[1174px] top-[402px] z-30 cursor-pointer transition-transform hover:translate-x-1"
            >
              <Image src="/icons/arrow-long-red.svg" alt="" width={56} height={56} className="rotate-90 -scale-y-100" />
            </button>
          </>
        )}

        <div className="mt-auto mb-[46px] w-full">{caption(!light)}</div>
      </div>
    </section>
  );
}
