import Image from "next/image";
import Link from "next/link";
import { productHref, type FeaturedCard, type MobileFeaturedCard } from "@/data/gaming";
import ArtImage from "./ArtImage";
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
    <Link href={card.href} className="relative block h-[376px] border border-white bg-[#f6f6f6]">
      <div className="absolute inset-x-0 top-[48px] h-[278px]">
        <Image src={card.image.src} alt={card.image.alt ?? ""} fill sizes="100vw" className="object-contain" />
      </div>
      <h3 className="absolute left-[21px] top-[22px] font-lexend text-[17.4px] font-medium uppercase leading-[1.2] tracking-[-0.17px] text-ink">
        {card.name}
      </h3>
      <p className="absolute bottom-[34px] left-[21px] w-[250px] font-lexend text-[12px] font-light capitalize leading-[1.25] tracking-[0.4px] text-ink/75">
        {card.description}
      </p>
      <Image src="/icons/arrow-circle-right.svg" alt="" width={40} height={40} className="absolute bottom-[28px] right-[18px] size-10" />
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

      <div className="page-frame relative hidden h-[728px] lg:block">
        <CenteredHeading
          title="FEATURED PRODUCTS"
          subtitle="Explore our new collection gear!"
          className="absolute left-1/2 top-20 -translate-x-1/2"
        />

        <ul className="absolute left-20 top-[216px] flex gap-4">
          {cards.map((card) => (
            <li key={productHref(card.product)}>
              {/* At rest as in Figma (title, label, description and arrow all shown). Hover: the render zooms
                  a little (globals.css `.lily-art`), a shadow, and the arrow turns to point up-right as it moves
                  toward that corner */}
              <Link
                href={productHref(card.product)}
                className="group group/lily relative block h-[432px] w-[416px] overflow-hidden border-[1.2px] border-white/50 bg-[#f6f6f6] transition-shadow duration-500 hover:shadow-card-hover"
              >
                {card.art.map((art, i) => (
                  <ArtImage key={i} art={art} className="lily-art" />
                ))}
                <h3 className="absolute left-6 top-6 w-[236px] font-lexend text-[20px] font-medium uppercase leading-[1.2] tracking-[-0.2px] text-ink">
                  {card.name}
                </h3>
                <p className="absolute right-6 top-6 font-lexend text-[12px] uppercase leading-[1.2] text-ink">
                  {card.label}
                </p>
                <p className="absolute left-6 top-[380px] w-[236px] font-lexend text-[12px] font-light capitalize leading-[1.2] tracking-[0.72px] text-balance text-ink/75">
                  {card.description}
                </p>
                {/* 56px diagonal arrow (the SVG points up-right) rotated 45° → points right; 79.2px rotated
                    bounds centred at (372, 394), inside the card's bottom-right corner, level with the description.
                    On hover it turns back to up-right and moves toward that corner. */}
                <span className="absolute left-[332.4px] top-[354.4px] flex size-[79.196px] items-center justify-center">
                  <Image
                    src="/icons/arrow-circle-diag.svg"
                    alt=""
                    width={56}
                    height={56}
                    className="rotate-45 transition-[rotate,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:rotate-0 motion-reduce:transition-none"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
