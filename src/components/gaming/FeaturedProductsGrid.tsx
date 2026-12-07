import Image from "next/image";
import Link from "next/link";
import { productHref, type FeaturedCard, type MobileFeaturedCard } from "@/data/gaming";
import CenteredHeading from "./CenteredHeading";

/** Mobile card without its own art: the desktop render, fitted into the card's image slot. */
const toMobileCard = (card: FeaturedCard): MobileFeaturedCard => {
  const art = card.art[card.art.length - 1];
  return {
    name: card.name,
    description: card.description,
    href: productHref(card.product),
    image: { ...art, box: { left: 10.69, top: 27.79, w: 149.63, h: 149.63 }, crop: undefined, fit: "contain" },
  };
};

/**
 * Mobile card (Figma "Frame 130" … "Frame 140", 171×205). Stacked areas that never overlap: name (2 lines max),
 * a photo slot the render is fitted inside, and the description beside the arrow. Text is 12/11px (Figma 10px
 * was below phone reading size), so the card is a little taller than the frame.
 */
function MobileCard({ card }: { card: MobileFeaturedCard }) {
  return (
    <li>
      <Link href={card.href} className="flex h-[232px] flex-col overflow-hidden bg-[#f6f6f6] p-2.5">
        <h3 className="line-clamp-2 min-h-[2.4em] font-lexend text-[12px] font-medium uppercase leading-[1.2] text-ink">{card.name}</h3>
        <span className="relative mt-1 min-h-0 flex-1">
          <Image src={card.image.src} alt={card.image.alt ?? ""} fill sizes="45vw" className="object-contain" />
        </span>
        <span className="mt-1.5 flex items-center gap-2">
          <span className="line-clamp-2 min-w-0 flex-1 font-lexend text-[11px] font-light capitalize leading-[1.2] tracking-[0.3px] text-ink/75">
            {card.description}
          </span>
          <Image src="/icons/arrow-circle-right.svg" alt="" width={20} height={20} className="size-5 shrink-0" />
        </span>
      </Link>
    </li>
  );
}

/** Office mobile: the first product as a 358×376 hero card (Figma "Rectangle 28"). */
function MobileHeroCard({ card }: { card: MobileFeaturedCard }) {
  return (
    <Link href={card.href} className="flex h-[376px] flex-col border border-white bg-[#f6f6f6] px-[21px] pt-[22px] pb-6">
      <h3 className="font-lexend text-[17.4px] font-medium uppercase leading-[1.2] tracking-[-0.17px] text-ink">{card.name}</h3>
      <span className="relative my-3 min-h-0 flex-1">
        <Image src={card.image.src} alt={card.image.alt ?? ""} fill sizes="100vw" className="object-contain" />
      </span>
      <span className="flex items-end justify-between gap-4">
        <span className="line-clamp-3 max-w-[250px] font-lexend text-[12px] font-light capitalize leading-[1.25] tracking-[0.4px] text-ink/75">
          {card.description}
        </span>
        <Image src="/icons/arrow-circle-right.svg" alt="" width={40} height={40} className="size-10 shrink-0" />
      </span>
    </Link>
  );
}

type FeaturedProductsGridProps = {
  cards: FeaturedCard[];
  /** Mobile grid (defaults to `cards`) */
  mobileCards?: MobileFeaturedCard[];
  light?: boolean;
};

// API: dynamic data – featured product cards (via props)
/** Figma "Desktop - 15" on the gaming landing page – three 416×432 product cards. */
export default function FeaturedProductsGrid({ cards, mobileCards, light }: FeaturedProductsGridProps) {
  const mobile = mobileCards ?? cards.map(toMobileCard);
  // Office leads with one large card; gaming is a plain two-column grid
  const [hero, ...rest] = light ? mobile : [undefined, ...mobile];

  return (
    <section className={`overflow-hidden ${light ? "bg-white" : "bg-silver-mobile lg:bg-silver"}`}>
      {/* Mobile – Figma "Game Product" / "Office Produce" screen 4 */}
      <div className={`mobile-frame px-4 pt-14 lg:hidden ${light ? "pb-14" : "pb-[88px]"}`}>
        <CenteredHeading compact title="FEATURED PRODUCTS" subtitle="Explore our new collection gear!" />
        <div className="mt-[42px] flex flex-col gap-4">
          {hero && <MobileHeroCard card={hero} />}
          <ul className="grid grid-cols-2 gap-x-[18px] gap-y-4">
            {rest.map((card) => card && <MobileCard key={card.name + card.href} card={card} />)}
          </ul>
        </div>
      </div>

      <div className="page-frame hidden px-20 pt-20 pb-20 lg:block">
        <CenteredHeading title="FEATURED PRODUCTS" subtitle="Explore our new collection gear!" />

        <ul className="mt-12 grid grid-cols-3 gap-4">
          {cards.map((card) => {
            // The product photo (designed cards may also carry decoration layers, which are left out)
            const photo = card.art.find((a) => a.alt) ?? card.art[0];
            return (
              <li key={productHref(card.product)}>
                {/* Hover: the render zooms a little (globals.css `.lily-art`), a shadow, and the arrow turns to
                    point up-right as it moves toward that corner */}
                <Link
                  href={productHref(card.product)}
                  className="group group/lily flex h-[432px] flex-col overflow-hidden border-[1.2px] border-white/50 bg-[#f6f6f6] p-6 transition-shadow duration-500 hover:shadow-card-hover"
                >
                  <span className="flex items-start justify-between gap-4">
                    <h3 className="line-clamp-2 min-w-0 font-lexend text-[20px] font-medium uppercase leading-[1.2] tracking-[-0.2px] text-ink">
                      {card.name}
                    </h3>
                    <span className="shrink-0 font-lexend text-[12px] uppercase leading-[1.2] text-ink">{card.label}</span>
                  </span>
                  {/* Photo frame: the rest of the card between the title and the description */}
                  <span className="relative my-3 min-h-0 flex-1">
                    {photo && (
                      <Image src={photo.src} alt={photo.alt ?? card.name} fill sizes="368px" className="lily-art object-contain" />
                    )}
                  </span>
                  <span className="flex items-end justify-between gap-4">
                    <span className="line-clamp-3 max-w-[236px] font-lexend text-[12px] font-light capitalize leading-[1.2] tracking-[0.72px] text-balance text-ink/75">
                      {card.description}
                    </span>
                    {/* 56px diagonal arrow (the SVG points up-right) rotated 45° → points right; on hover it turns back
                        to up-right and moves toward that corner */}
                    <Image
                      src="/icons/arrow-circle-diag.svg"
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 shrink-0 rotate-45 transition-[rotate,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:rotate-0 motion-reduce:transition-none"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
