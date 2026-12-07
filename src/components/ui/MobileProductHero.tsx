import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { cq } from "@/lib/mobile";

/** `.slide-reveal` timing (globals.css) – only animates inside a carousel slide with `data-active` */
const reveal = (shift: number, delay: number) =>
  ({ "--shift": `${shift}px`, "--reveal-delay": `${delay}ms` }) as CSSProperties;

type MobileProductHeroProps = {
  eyebrow: string;
  title: ReactNode;
  /** h1 on the page's first hero, h2 elsewhere */
  as?: "h1" | "h2";
  description: string;
  href: string;
  /** Vertical outlined model name beside the render */
  model: string;
  image: { src: string; alt: string };
  thumbnails: { src: string; alt: string }[];
  priority?: boolean;
};

// API: dynamic data – product hero content (via props)
/**
 * Mobile product hero – Figma "Home Mobile version" screen 1 (390×800 incl. 96px header):
 * copy + button, then the main photo frame (the whole product always shows) and three thumbnails.
 * Shared by the home carousel and the gaming featured-product page.
 */
export default function MobileProductHero({
  eyebrow,
  title,
  as: Title = "h2",
  description,
  href,
  model,
  image,
  thumbnails,
  priority,
}: MobileProductHeroProps) {
  return (
    <div className="mobile-frame pb-2 lg:hidden">
      <div className="flex flex-col items-start px-4 pt-10 text-white">
        <p className="slide-reveal font-lexend text-[16px] leading-5 text-white/80" style={reveal(32, 100)}>
          {eyebrow}
        </p>
        <Title className="slide-reveal mt-2 font-lexend-deca text-[32px] font-black leading-[1.2]" style={reveal(32, 170)}>
          {title}
        </Title>
        <p className="slide-reveal mt-4 font-lato text-[16px] font-light leading-6 text-white/80" style={reveal(32, 240)}>
          {description}
        </p>
        <div className="slide-reveal mt-6" style={reveal(32, 310)}>
          <ButtonLink href={href} chevron className="h-10 px-5 font-lato text-[14px] font-bold leading-normal">
            More details
          </ButtonLink>
        </div>
      </div>

      {/* Photo row: the main photo frame and the thumbnail column side by side; the outlined model name is decoration */}
      <div className="relative mt-[17px] grid grid-cols-[minmax(0,1fr)_24%] items-center gap-2 px-4">
        <div
          aria-hidden
          className="slide-reveal pointer-events-none absolute flex items-center justify-center"
          style={{ left: cq(69), top: cq(48), width: cq(73), height: cq(250), ...reveal(60, 60) }}
        >
          <p className="-rotate-90 font-lato font-bold leading-none whitespace-nowrap text-outline-white" style={{ fontSize: cq(93) }}>
            {model}
          </p>
        </div>
        <div className="slide-reveal relative aspect-[5/6] drop-hero-main" style={reveal(90, 140)}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 70vw, 450px"
            preload={priority}
            draggable={false}
            className="object-contain"
          />
        </div>
        <ul className="flex flex-col">
          {thumbnails.slice(0, 3).map((t, i) => (
            <li key={t.src} className="slide-reveal relative aspect-square w-full drop-thumb" style={reveal(40, 240 + i * 70)}>
              <Image src={t.src} alt={t.alt} fill sizes="25vw" draggable={false} className="object-contain" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
