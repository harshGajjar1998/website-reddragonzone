import Image from "next/image";

const H = "/images/office/hero";

/**
 * Keyboard fan, pre-rendered from Figma with rotation + shadows. Each layer is placed in % of the fan's
 * own box (1010×474, the layers' render bounds in the 688px hero), back-to-front as in the design, so the
 * fan scales as one picture and never spills out of its box.
 */
const FAN = { left: 200, top: 214, w: 1010, h: 474 };
const keyboards = [
  { src: `${H}/keyboard-5.png`, left: 844, top: 357, w: 366, h: 331 },
  { src: `${H}/keyboard-1.png`, left: 200, top: 357, w: 366, h: 331 },
  { src: `${H}/keyboard-2.png`, left: 318, top: 273, w: 412, h: 415 },
  { src: `${H}/keyboard-4.png`, left: 672, top: 273, w: 412, h: 415 },
  { src: `${H}/keyboard-3.png`, left: 481, top: 214, w: 448, h: 474 },
];
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

function KeyboardFan({ className = "", sizes }: { className?: string; sizes: string }) {
  return (
    <div className={`relative aspect-[1010/474] ${className}`}>
      {keyboards.map((k, i) => (
        <Image
          key={k.src}
          src={k.src}
          alt={i === keyboards.length - 1 ? "Redragon office keyboards" : ""}
          width={k.w * 2}
          height={k.h * 2}
          sizes={sizes}
          preload
          className="absolute"
          style={{
            left: pct(k.left - FAN.left, FAN.w),
            top: pct(k.top - FAN.top, FAN.h),
            width: pct(k.w, FAN.w),
            height: pct(k.h, FAN.h),
          }}
        />
      ))}
    </div>
  );
}

/** Figma "Frame 105" (Office landing page) – "Office Products" over a keyboard fan (688px). */
export default function OfficeHero() {
  return (
    <section className="overflow-hidden bg-[linear-gradient(90deg,#454344_0%,#727071_78.646%)] lg:bg-[#f6f6f6]">
      {/* Mobile: the title, then the whole fan across the screen */}
      <div className="mobile-frame flex flex-col pt-40 pb-6 lg:hidden">
        <Image
          src={`${H}/backdrop.png`}
          alt=""
          width={2000}
          height={910}
          preload
          className="pointer-events-none absolute left-1/2 top-[-96px] h-[800px] w-[1776px] max-w-none -translate-x-1/2"
        />
        <h1 className="relative text-center font-audiowide text-[min(72px,17cqw)] leading-[1.1]">
          <span className="text-ink">Office</span>
          <br />
          <span className="text-[#e60012]">Products</span>
        </h1>
        <KeyboardFan sizes="40vw" className="mx-4 mt-10" />
      </div>

      <div className="page-frame hidden h-[688px] flex-col lg:flex">
        <Image
          src={`${H}/backdrop.png`}
          alt=""
          width={2000}
          height={910}
          preload
          className="pointer-events-none absolute left-[-158px] top-[-111px] h-[799px] w-[1756px] max-w-none"
        />
        <h1 className="relative pt-24 pl-[229px] font-audiowide text-[112px] leading-[1.2]">
          <span className="text-ink/80">Office</span> <span className="text-[#e60012]">Products</span>
        </h1>
        <KeyboardFan sizes="450px" className="mt-auto ml-[200px] w-[1010px]" />
      </div>
    </section>
  );
}
