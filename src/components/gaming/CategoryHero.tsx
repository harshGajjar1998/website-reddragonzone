import Image from "next/image";
import Link from "next/link";
import type { GamingCategory } from "@/data/gaming";

// Secondary navigation: small and quiet next to the 64px title. Lexend Giga is very wide, so long names
// (e.g. MECHANICAL KEYBOARDS) must stay inside the copy column and never run into the hero image.
const crumb = "font-lexend-giga text-[15px] leading-[1.2] tracking-[0.04em] whitespace-nowrap";

// API: dynamic data – category banner (via props)
/** Figma "Frame 3" of the category page – breadcrumb, title, copy and hero render (688px). */
/**
 * `parent` is the breadcrumb step between HOME and the page (default Gaming Products); a landing page
 * passes null, so the breadcrumb is HOME / its own name.
 */
export default function CategoryHero({
  category,
  parent = { label: "GAMING PRODUCTS", href: "/gaming" },
}: {
  category: Pick<GamingCategory, "hero">;
  parent?: { label: string; href: string } | null;
}) {
  const { hero } = category;
  const first = parent ?? { label: "HOME", href: "/" };
  return (
    <section className="bg-silver-mobile overflow-hidden lg:bg-silver">
      {/* Mobile – no Figma frame; follows the office category hero (copy over a 344×320 render) */}
      <div className="mobile-frame px-4 pt-10 pb-12 lg:hidden">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 font-lexend-giga text-[14px] leading-[1.2] text-ink">
            <li>
              <Link href={first.href} className="text-ink/70">
                {first.label}
              </Link>
            </li>
            <li aria-hidden className="text-ink/70">
              /
            </li>
            <li aria-current="page" className="font-medium text-dragon">
              {hero.breadcrumb}
            </li>
          </ol>
        </nav>
        <h1 className="mt-2 font-lexend-exa text-[32px] font-semibold leading-[1.2] text-ink [overflow-wrap:anywhere]">{hero.title}</h1>
        <div className="relative mt-6 h-[320px] w-full">
          <Image
            src={hero.image.src}
            alt={hero.image.alt ?? hero.title}
            fill
            sizes="(max-width: 640px) 100vw, 640px"
            preload
            className={`object-contain ${hero.image.shadow ?? "drop-product"}`}
          />
        </div>
        <Image src="/icons/gaming/hero-rule.svg" alt="" width={87} height={2} className="mt-6" />
        <p className="mt-5 whitespace-pre-line font-lexend-deca text-[16px] font-light leading-[1.4] tracking-[0.48px] text-[#626466]">
          {hero.description}
        </p>
      </div>

      <div className="page-frame hidden h-[688px] grid-cols-[620px_minmax(0,1fr)] gap-x-5 pr-20 pl-20 lg:grid">
        {/* Copy column */}
        <div className="flex min-w-0 flex-col justify-center">
          <nav aria-label="Breadcrumb" className="w-full">
            <ol className="flex min-w-0 items-center text-ink/75">
              <li>
                <Link href="/" className={`${crumb} hover:text-dragon`}>
                  HOME
                </Link>
              </li>
              {parent && (
                <li className="flex shrink-0 items-center pl-1">
                  <span aria-hidden className={`${crumb} px-2 [text-box:trim-both_cap_alphabetic]`}>
                    /
                  </span>
                  <Link href={parent.href} className={`${crumb} hover:text-dragon`}>
                    {parent.label}
                  </Link>
                </li>
              )}
              <li className="flex min-w-0 items-center pl-1">
                <span aria-hidden className={`${crumb} px-2 [text-box:trim-both_cap_alphabetic]`}>
                  /
                </span>
                <span aria-current="page" title={hero.breadcrumb} className={`${crumb} truncate font-medium text-dragon`}>
                  {hero.breadcrumb}
                </span>
              </li>
            </ol>
          </nav>
          <h1 className="mt-[13px] font-lexend-exa text-[64px] font-semibold leading-[1.2] break-words text-ink">{hero.title}</h1>
          <div className="mt-6 flex max-w-[556px] flex-col gap-5">
            <Image src="/icons/gaming/hero-rule.svg" alt="" width={87} height={2} className="-mx-px -my-px" />
            <p className="whitespace-pre-line font-lexend-deca text-[16px] font-light leading-[1.4] tracking-[0.48px] text-[#626466]">
              {hero.description}
            </p>
          </div>
        </div>

        {/* Photo frame, 64px from the top and bottom; the whole product always fits inside it */}
        <div className="relative my-16">
          <Image
            src={hero.image.src}
            alt={hero.image.alt ?? hero.title}
            fill
            sizes="640px"
            preload
            className={`object-contain ${hero.image.shadow ?? "drop-product"}`}
          />
        </div>
      </div>
    </section>
  );
}
