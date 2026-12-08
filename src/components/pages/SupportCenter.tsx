"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { categoryOf, type Catalogue, type CatalogueProduct } from "@/data/gaming";
import { supportSearchHref, type DownloadType, type SupportTile } from "@/data/pages";
import { useCatalogue } from "@/lib/catalogue";
import { searchCatalogue } from "@/lib/search";

const PAGE = 8;
const TILE_BG = "/images/pages/support/tile-bg.png";
/** Most suggestions the hero search lists while typing */
const SUGGEST = 8;

/** A product with files in the CMS (Drivers & firmware), as the support page lists it */
type Item = {
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  image: { src: string; alt: string };
  /** The Finder section the "Software" link opens (software, else driver, else firmware); unset = none */
  software?: DownloadType;
  manual: boolean;
};

const toItem = (catalogue: Catalogue, p: CatalogueProduct): Item | null => {
  const types = new Set((p.downloads ?? []).filter((g) => g.releases.length > 0).map((g) => g.type));
  if (types.size === 0) return null;
  return {
    slug: p.slug,
    name: p.name,
    category: p.category,
    categoryLabel: categoryOf(catalogue, p)?.label ?? "",
    image: { src: p.image.src, alt: p.image.alt || p.name },
    software: (["software", "driver", "firmware"] as const).find((t) => types.has(t)),
    manual: types.has("manual"),
  };
};

/** Every product matching the query, once (a version match counts as its product); all products when it is empty */
function findProducts(catalogue: Catalogue, query: string): CatalogueProduct[] {
  if (!query.trim()) return catalogue.products;
  const bySlug = new Map(catalogue.products.map((p) => [p.slug, p]));
  const seen = new Set<string>();
  const out: CatalogueProduct[] = [];
  for (const hit of searchCatalogue(catalogue, query)) {
    const p = bySlug.get(hit.slug);
    if (p && !seen.has(p.slug)) {
      seen.add(p.slug);
      out.push(p);
    }
  }
  return out;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function SearchBox({
  value,
  onChange,
  onSubmit,
  placeholder,
  button,
  label,
  className,
  input,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  placeholder: string;
  button: string;
  label: string;
  className?: string;
  /** Extra input attributes (the hero search's combobox wiring) */
  input?: React.InputHTMLAttributes<HTMLInputElement>;
  /** Shown under the field (the suggestions list) */
  children?: ReactNode;
}) {
  return (
    <form
      role="search"
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        onSubmit();
      }}
      className={`flex flex-col gap-3 sm:flex-row sm:items-center lg:gap-[18px] ${className ?? ""}`}
    >
      <div className="relative w-full sm:w-[341px]">
        <label className="flex h-[50px] w-full items-center justify-between gap-3 rounded-[4px] border border-ink bg-white/40 px-4 lg:h-12 lg:px-5">
          <span className="sr-only">{label}</span>
          <input
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            className="w-full bg-transparent font-lexend-deca text-[16px] leading-none text-ink outline-none placeholder:text-ink/70"
            {...input}
          />
          <Image src="/icons/pages/search.svg" alt="" width={18} height={18} className="shrink-0" />
        </label>
        {children}
      </div>
      <button
        type="submit"
        className="h-[50px] w-full cursor-pointer rounded-[4px] bg-crimson font-lexend-deca text-[16px] font-semibold uppercase tracking-[1px] text-white transition-colors hover:bg-[#c3151c] sm:w-[200px] lg:h-12"
      >
        {button}
      </button>
    </form>
  );
}

/**
 * Hero search: suggests real products while typing (with whether they have files). Picking one opens its downloads in
 * the Finder. "Find" opens the product when the text names one; otherwise (for example "keyboard") it filters the
 * list below.
 */
function HeroSearch({ catalogue, loaded, onBrowse, className }: { catalogue: Catalogue; loaded: boolean; onBrowse: (q: string) => void; className?: string }) {
  const router = useRouter();
  const id = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const matches = useMemo(() => (q.trim() ? findProducts(catalogue, q) : []), [catalogue, q]);
  const hits = matches.slice(0, SUGGEST);
  const showList = open && q.trim() !== "";

  const openProduct = (slug: string) => {
    setOpen(false);
    router.push(supportSearchHref(slug));
  };
  const browse = () => {
    setOpen(false);
    onBrowse(q.trim());
  };
  const submit = () => {
    if (!q.trim()) return;
    if (active >= 0 && hits[active]) return openProduct(hits[active].slug);
    const exact = matches.find((p) => [p.slug, p.name, p.model ?? ""].some((n) => norm(n) === norm(q)));
    if (exact) return openProduct(exact.slug);
    if (matches.length === 1) return openProduct(matches[0].slug);
    browse();
  };

  return (
    <SearchBox
      value={q}
      onChange={(v) => {
        setQ(v);
        setOpen(true);
        setActive(-1);
      }}
      onSubmit={submit}
      placeholder="Product name or model, e.g. K552"
      button="Find"
      label="Find manuals and software for a product"
      className={className}
      input={{
        role: "combobox",
        "aria-expanded": showList,
        "aria-controls": `${id}-list`,
        "aria-autocomplete": "list",
        "aria-activedescendant": active >= 0 ? `${id}-${active}` : undefined,
        onFocus: () => setOpen(true),
        onBlur: () => setOpen(false),
        onKeyDown: (e) => {
          if (e.key === "ArrowDown" && hits.length) {
            e.preventDefault();
            setOpen(true);
            setActive((i) => (i + 1) % hits.length);
          } else if (e.key === "ArrowUp" && hits.length) {
            e.preventDefault();
            setActive((i) => (i <= 0 ? hits.length - 1 : i - 1));
          } else if (e.key === "Escape") setOpen(false);
        },
      }}
    >
      {showList && (
        // onMouseDown keeps the field focused so a click lands before the list closes
        <div
          onMouseDown={(e) => e.preventDefault()}
          className="absolute inset-x-0 top-full z-30 mt-1 overflow-hidden rounded-[4px] border border-[#c5c5c7] bg-white text-left shadow-[0_12px_28px_rgba(0,0,0,0.18)]"
        >
          {!loaded ? (
            <p className="px-4 py-3 font-lexend-deca text-[14px] text-ink/60">Loading products…</p>
          ) : hits.length === 0 ? (
            <p className="px-4 py-3 font-lexend-deca text-[14px] text-ink/70">
              No product matches &ldquo;{q.trim()}&rdquo;. Try the model code printed under the product, for example K552.
            </p>
          ) : (
            <>
              <ul id={`${id}-list`} role="listbox" aria-label="Products" className="max-h-[352px] overflow-y-auto py-1">
                {hits.map((p, i) => {
                  const item = toItem(catalogue, p);
                  return (
                    <li
                      key={p.slug}
                      id={`${id}-${i}`}
                      role="option"
                      aria-selected={i === active}
                      onClick={() => openProduct(p.slug)}
                      onMouseEnter={() => setActive(i)}
                      className={`flex cursor-pointer items-center gap-3 px-3 py-2 ${i === active ? "bg-[#f2f2f2]" : ""}`}
                    >
                      <span className="relative size-11 shrink-0">
                        <Image src={p.image.src} alt="" fill sizes="44px" className="object-contain" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-lexend-deca text-[15px] font-medium leading-5 text-ink">{p.name}</span>
                        <span className="block truncate font-lexend-deca text-[13px] leading-[18px] text-ink/60">
                          {categoryOf(catalogue, p)?.label}
                          {" · "}
                          {item ? [item.software && "Software", item.manual && "Manual"].filter(Boolean).join(" & ") : "No downloads yet"}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              {matches.length > 1 && (
                <button
                  type="button"
                  onClick={browse}
                  className="block w-full cursor-pointer border-t border-[#e5e5e5] px-4 py-3 text-left font-lexend-deca text-[14px] font-medium text-[#e60012] hover:bg-[#f7f7f7]"
                >
                  Show all {matches.length} products for &ldquo;{q.trim()}&rdquo;
                </button>
              )}
            </>
          )}
        </div>
      )}
    </SearchBox>
  );
}

function Tile({ tile, active, onSelect }: { tile: SupportTile; active: boolean; onSelect: () => void }) {
  const { art } = tile;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className="group relative grid h-[250px] shrink-0 cursor-pointer grid-cols-[minmax(0,1fr)_46%] overflow-clip bg-white text-left outline outline-1 outline-black transition-shadow hover:shadow-card-hover"
      style={{ width: tile.width }}
    >
      {!tile.plain && (
        <Image
          src={TILE_BG}
          alt=""
          width={960}
          height={600}
          sizes="720px"
          className="pointer-events-none absolute left-0 top-[-50px] h-[300px] max-w-none object-cover opacity-20"
          style={{ width: tile.width + 16 }}
        />
      )}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-[-16px] font-gotham text-[80px] font-black tracking-[2.4px] text-[#bababa]/60 ${
          tile.lines ? "top-[53px] leading-[0.9]" : "top-[77px] leading-[1.2] whitespace-nowrap"
        }`}
      >
        {tile.lines ? (
          <>
            {tile.lines[0]}
            <br />
            {tile.lines[1]}
          </>
        ) : (
          tile.ghost
        )}
      </span>
      <span className="relative self-center pr-2 font-lexend-deca text-[30px] font-medium leading-[1.2] text-ink" style={{ paddingLeft: tile.inset }}>
        {tile.lines ? (
          <>
            {tile.lines[0]}
            <br />
            {tile.lines[1]}
          </>
        ) : (
          tile.label
        )}
      </span>
      {/* Photo frame: the whole product always fits inside it */}
      <span className="pointer-events-none relative m-4">
        <Image src={art.src} alt="" fill sizes="340px" className="object-contain" />
      </span>
      {/* 20% dim, lifted on hover / when selected (Figma hover state on "Keyboards") */}
      <span
        aria-hidden
        className={`absolute inset-0 bg-black/20 transition-opacity group-hover:opacity-0 ${active ? "opacity-0" : ""}`}
      />
    </button>
  );
}

/** Mobile tile – Figma "Support — Mobile" categories: 154px high, pattern, watermark; the label on top, a photo frame below. */
function MobileTile({ tile, active, onSelect }: { tile: SupportTile; active: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className={`group relative flex h-[154px] cursor-pointer flex-col overflow-hidden bg-white p-3 text-left outline outline-1 ${
        active ? "outline-2 outline-dragon" : "outline-[#6f6f6f]"
      }`}
    >
      <Image src={TILE_BG} alt="" fill sizes="342px" className="pointer-events-none object-cover opacity-20" />
      <span
        aria-hidden
        className="pointer-events-none absolute left-[-6px] top-2 font-gotham text-[29px] font-black uppercase leading-[35px] whitespace-nowrap text-[#bababa]/60"
      >
        {tile.ghost.replace(/s+/g, " ")}
      </span>
      <span className="relative font-lexend-deca text-[18px] font-medium leading-[22px] text-ink">{tile.label}</span>
      {/* Photo frame: the rest of the tile; the whole product always fits inside it */}
      <span className="pointer-events-none relative mt-2 min-h-0 flex-1">
        <Image src={tile.art.src} alt="" fill sizes="180px" className="object-contain object-right-bottom" />
      </span>
      {/* Same 20% dim as the desktop tiles, lifted when selected */}
      <span aria-hidden className={`absolute inset-0 bg-black/20 transition-opacity ${active ? "opacity-0" : ""}`} />
    </button>
  );
}

/** The card's two actions; a type the product has no file for is shown greyed out */
function Actions({ item, className, mobile }: { item: Item; className: string; mobile?: boolean }) {
  const size = mobile ? 20 : 24;
  const off = `${className} pointer-events-none opacity-35`;
  const action = (type: DownloadType | undefined, text: string) =>
    type ? (
      <Link href={supportSearchHref(item.slug, type)} className={className}>
        <Image src="/icons/pages/download.svg" alt="" width={size} height={size} />
        {text}
      </Link>
    ) : (
      <span className={off} aria-disabled title={`No ${text.toLowerCase()} for this product yet`}>
        <Image src="/icons/pages/download.svg" alt="" width={size} height={size} />
        {text}
      </span>
    );
  return (
    <>
      {action(item.software, "Software")}
      {action(item.manual ? "manual" : undefined, "Manual")}
    </>
  );
}

/** Mobile download card – Figma "Download product" (342×362): name, category, render, two outlined actions. */
function MobileDownloadCard({ item }: { item: Item }) {
  const action =
    "flex h-12 flex-1 items-center justify-center gap-1.5 rounded-[4px] border border-[#e60012]/25 font-lexend-deca text-[15px] font-semibold uppercase tracking-[0.5px] text-[#e60012]";
  return (
    <li className="flex flex-col bg-[#f6f6f6] p-5 lg:hidden">
      <div className="flex items-start justify-between gap-4">
        <Link href={supportSearchHref(item.slug)} className="min-w-0 font-lexend text-[16px] font-semibold uppercase leading-5 text-ink">
          {item.name}
        </Link>
        <p className="shrink-0 font-lexend text-[11px] uppercase leading-5 text-ink/70">{item.categoryLabel}</p>
      </div>
      <div className="relative mt-4 h-[200px] w-full">
        <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 640px) 80vw, 302px" className="object-contain" />
      </div>
      <div className="mt-4 flex gap-3">
        <Actions item={item} className={action} mobile />
      </div>
    </li>
  );
}

function DownloadCard({ item }: { item: Item }) {
  const link = "flex items-center gap-1 font-lexend-deca text-[14px] font-medium uppercase tracking-[1px] text-[#e60012] hover:underline";
  return (
    <li className="hidden h-[384px] w-[308px] flex-col bg-[#f6f6f6] p-6 outline outline-[1.2px] outline-offset-[-1.2px] outline-white/50 lg:flex">
      <div className="flex items-start justify-between gap-3">
        <Link
          href={supportSearchHref(item.slug)}
          className="line-clamp-2 min-w-0 font-lexend text-[16px] font-medium uppercase leading-[1.25] tracking-[-0.16px] text-ink hover:underline"
        >
          {item.name}
        </Link>
        <p className="shrink-0 pt-0.5 font-lexend text-[12px] uppercase leading-[1.2] text-ink/70">{item.categoryLabel}</p>
      </div>
      {/* Photo frame: the whole product always fits inside it */}
      <div className="relative my-4 min-h-0 flex-1">
        <Image src={item.image.src} alt={item.image.alt} fill sizes="260px" className="object-contain" />
      </div>
      <div className="flex justify-between">
        <Actions item={item} className={link} />
      </div>
    </li>
  );
}

/**
 * Support page body: hero search, category tiles and the manuals/software list.
 * The list is every product with files in the CMS (Drivers & firmware), from the live catalogue.
 */
// API: dynamic data – support topics (CMS, via props) + products and their files (catalogue)
export default function SupportCenter({ supportTiles }: { supportTiles: SupportTile[][] }) {
  const { catalogue, loaded } = useCatalogue();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE);
  const listRef = useRef<HTMLElement>(null);

  // API: dynamic data – products with manuals or software, filtered as you type and by the chosen topic
  const results = useMemo(
    () =>
      findProducts(catalogue, query)
        .filter((p) => !category || p.category === category)
        .map((p) => toItem(catalogue, p))
        .filter((x): x is Item => x !== null),
    [catalogue, query, category],
  );
  const categoryLabel = supportTiles.flat().find((t) => t.slug === category)?.label;

  const toList = () => listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const browse = (q: string) => {
    setQuery(q);
    setCategory(null);
    setShown(PAGE);
    toList();
  };
  const pickTopic = (slug: string) => {
    setCategory(category === slug ? null : slug);
    setShown(PAGE);
    toList();
  };

  return (
    <>
      {/* Hero (Figma "Desktop - 23") */}
      <section className="relative bg-gradient-to-r from-[#454344] to-[#727071] lg:h-[544px]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/pages/support/hero.png"
            alt=""
            width={2880}
            height={1088}
            preload
            className="absolute left-1/2 top-0 h-[544px] w-[1440px] max-w-none -translate-x-1/2"
          />
        </div>
        {/* Mobile – Figma "Support hero" (390×386) */}
        <div className="relative px-6 pt-10 pb-10 lg:hidden">
          {/* Light wash keeps the copy legible while the photo still shows through */}
          <div aria-hidden className="absolute inset-0 bg-white/35" />
          <p className="relative font-lexend-deca text-[18px] leading-5 text-[#e60012]">Support</p>
          <h1 className="relative mt-4 font-lexend-exa text-[32px] font-black leading-[36px] tracking-[-2.4px] text-ink">Manuals &amp; Software</h1>
          <p className="relative mt-4 font-lexend-deca text-[16px] leading-6 text-ink">
            Get the latest software, drivers and manuals for your Redragon products.
          </p>
          <HeroSearch catalogue={catalogue} loaded={loaded} onBrowse={browse} className="relative z-20 mt-6" />
        </div>
        <div className="page-frame relative hidden h-full flex-col items-start justify-center px-20 lg:flex">
          <p className="font-lexend-deca text-[22px] leading-[1.2] text-[#e60012]">Support</p>
          <h1 className="mt-4 font-lexend-exa text-[40px] font-black leading-[1.2] tracking-[-3.2px] text-ink">Manuals &amp; Software</h1>
          <p className="mt-4 max-w-[497px] font-lexend-deca text-[18px] font-light leading-[1.5] text-ink">
            Get the latest software, drivers and manuals for your Redragon products.
          </p>
          <HeroSearch catalogue={catalogue} loaded={loaded} onBrowse={browse} className="relative z-20 mt-8" />
        </div>
      </section>

      {/* Category tiles */}
      <section className="bg-white">
        <div className="grid grid-cols-2 gap-3 px-4 py-6 lg:hidden">
          {/* API: dynamic data – support topics */}
          {supportTiles.flat().map((tile) => (
            <MobileTile key={tile.slug} tile={tile} active={category === tile.slug} onSelect={() => pickTopic(tile.slug)} />
          ))}
        </div>
        <div className="page-frame hidden h-[800px] flex-col gap-6 lg:flex">
          {/* API: dynamic data – support topics */}
          {supportTiles.map((row, i) => (
            <div key={i} className="flex justify-between">
              {row.map((tile) => (
                <Tile key={tile.slug} tile={tile} active={category === tile.slug} onSelect={() => pickTopic(tile.slug)} />
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Manuals & software list (Figma "Section 12") */}
      <section id="products" ref={listRef} className="scroll-mt-4 bg-silver">
        <div className="page-frame flex flex-col items-center px-6 py-12 lg:min-h-[1152px] lg:px-20 lg:pt-[72px] lg:pb-16">
          <div className="flex w-full flex-col gap-2 lg:items-center lg:gap-4 lg:text-center">
            <h2 className="font-lexend-giga text-[22px] font-bold leading-7 tracking-[-1px] text-[#e60012] lg:text-[48px] lg:leading-[1.2] lg:tracking-[-3.84px] lg:text-[#e60012]/80 lg:[text-shadow:0_4px_4px_rgb(0_0_0/0.15)]">
              Manuals &amp; Software
            </h2>
            <p className="font-lexend-exa text-[22px] font-medium leading-[1.3] text-ink lg:text-[28px]">Find your product</p>
          </div>

          <SearchBox
            value={query}
            onChange={(v) => {
              setQuery(v);
              setShown(PAGE);
            }}
            onSubmit={toList}
            placeholder="Search by name, model or type"
            button="Search"
            label="Filter the manuals and software list"
            className="mt-6 w-full sm:w-auto lg:mt-8"
          />

          {/* Live count, announced to screen readers as the list changes */}
          <p aria-live="polite" className="mt-5 font-lexend-deca text-[14px] leading-5 text-ink/70">
            {!loaded
              ? "Loading manuals and software…"
              : `${results.length} ${results.length === 1 ? "product" : "products"} with manuals or software${
                  query.trim() ? ` for “${query.trim()}”` : ""
                }${categoryLabel ? ` in ${categoryLabel}` : ""}`}
          </p>
          {(category || query) && (
            <button
              type="button"
              onClick={() => {
                setCategory(null);
                setQuery("");
                setShown(PAGE);
              }}
              className="mt-2 cursor-pointer font-lexend text-[14px] text-dragon underline"
            >
              Clear search and filters
            </button>
          )}

          <ul className="mt-6 grid w-full grid-cols-1 gap-4 lg:w-auto lg:grid-cols-[repeat(4,308px)] lg:gap-6">
            {results.slice(0, shown).map((item) => (
              <DownloadCard key={item.slug} item={item} />
            ))}
            {results.slice(0, shown).map((item) => (
              <MobileDownloadCard key={`m-${item.slug}`} item={item} />
            ))}
          </ul>
          {loaded && results.length === 0 && (
            <p className="py-16 text-center font-lexend text-[16px] leading-6 text-ink/70">
              No manuals or software found. Try the model code printed under the product, for example K552.
            </p>
          )}

          {shown < results.length && (
            <button
              type="button"
              onClick={() => setShown((n) => n + PAGE)}
              className="mt-8 h-[50px] w-full cursor-pointer rounded-[4px] bg-crimson px-7 font-lato text-[16px] font-semibold uppercase tracking-[1px] text-white transition-colors hover:bg-[#c3151c] lg:mt-10 lg:h-12 lg:w-auto lg:rounded-[28px]"
            >
              Load More
            </button>
          )}
        </div>
      </section>
    </>
  );
}
