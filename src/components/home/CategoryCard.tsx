import Image from "next/image";
import type { CSSProperties } from "react";
import BrowseLink from "@/components/ui/BrowseLink";
import type { GearCard } from "@/data/home";
import { piece } from "@/lib/motion";

/**
 * Card sizes from "Choose Your Gears" (Figma "Section 4"):
 * wide = 592×176 desktop card, tall = 592×456 office Mice card, mobile = 122px-high phone card.
 * `art` is the photo column's width; `rise` is how far the photo frame reaches above the card.
 */
const SIZES = {
  wide: {
    card: "min-h-[176px] rounded-[40px]",
    copy: "gap-[34px] pt-[66px] pb-6 pl-8",
    title: "text-[24px]",
    ghost: "-left-2 top-[27px] text-[88px] font-medium uppercase",
    art: "w-[256px]",
    rise: "-top-[96px] bottom-4",
    sizes: "256px",
  },
  tall: {
    card: "min-h-[456px] rounded-[40px]",
    copy: "justify-between pt-[86px] pb-9 pl-10",
    title: "text-[32px]",
    ghost: "-left-[7px] top-[48px] text-[96px] font-bold",
    art: "w-[344px]",
    rise: "-top-[72px] bottom-6",
    sizes: "344px",
  },
  mobile: {
    card: "min-h-[122px] rounded-[24px]",
    copy: "gap-[27px] pt-[35px] pb-4 pl-6",
    title: "text-[20px]",
    ghost: "-left-[10px] top-2 text-[64px] font-medium",
    // Not a % width: inside the grid's auto column a percentage resolves to 0 and the photo disappeared
    art: "w-[clamp(120px,40vw,180px)]",
    rise: "-top-[40px] bottom-3",
    sizes: "180px",
  },
} as const;

export type CategoryCardProps = {
  card: GearCard;
  size?: keyof typeof SIZES;
  /** Start of this card's entrance stagger (ms) */
  delay?: number;
  /** Mirror the photo (the design faces some products the other way) */
  flip?: boolean;
  className?: string;
};

/**
 * Dark rounded category card: copy column on the left, photo frame on the right. The photo frame
 * rises above the card (the design's "breaking out" look), but the whole photo always fits inside
 * it (`object-contain`), whatever image the CMS supplies. The photo sits in the upper part of the
 * frame, so wide products (gamepads) pop out of the card like tall ones (mice, headsets). On entrance the card rises, the ghost word
 * slides in from the left, the copy follows and the photo slides in from the right; the photo zooms
 * while the card is hovered (`.card-art`).
 */
export default function CategoryCard({ card, size = "wide", delay = 0, flip, className = "" }: CategoryCardProps) {
  const s = SIZES[size];
  return (
    <div className={`group/card relative grid grid-cols-[minmax(0,1fr)_auto] ${s.card} ${className}`}>
      {/* Card face with its ghost word, clipped to the rounded corners */}
      <div aria-hidden className={`piece absolute inset-0 overflow-clip bg-graphite ${s.card}`} style={piece("bottom", delay)}>
        <p
          className={`piece absolute font-gotham leading-[1.2] whitespace-nowrap text-ghost ${s.ghost}`}
          style={piece("left", delay + 100)}
        >
          {card.ghost}
        </p>
      </div>

      <div className={`relative flex min-w-0 flex-col items-start ${s.copy}`}>
        <h3
          className={`piece font-lexend-deca font-medium leading-[1.2] text-white ${s.title}`}
          style={piece("bottom", delay + 250)}
        >
          {card.title}
        </h3>
        <div className="piece flex" style={piece("bottom", delay + 320)}>
          <BrowseLink href={card.href} size="sm" className={size === "mobile" ? "font-semibold!" : ""} />
        </div>
      </div>

      {/* Photo column: the frame rises above the card; a soft floor shadow sits under the product */}
      <div className={`relative ${s.art}`}>
        <span
          aria-hidden
          className="piece pointer-events-none absolute bottom-2 left-1/2 h-[14%] max-h-4 w-[62%] -translate-x-1/2 rounded-[50%] bg-[#242424] blur-[6px]"
          style={piece("bottom", delay + 200)}
        />
        <div
          className={`piece card-art pointer-events-none absolute inset-x-3 ${s.rise}`}
          style={{ ...(flip ? ({ "--flip": -1 } as CSSProperties) : {}), ...piece("right", delay + 200) }}
        >
          <Image src={card.image.src} alt={card.image.alt} fill sizes={s.sizes} className="object-contain object-[50%_30%] drop-card" />
        </div>
      </div>
    </div>
  );
}
