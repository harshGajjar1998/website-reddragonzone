"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { SearchProduct } from "@/data/navigation";
import { useCatalogue } from "@/lib/catalogue";
import { searchCatalogue } from "@/lib/search";
import { useChrome } from "./ChromeProvider";

/** Dims the part of `text` that matches the query, as in the design ("wireless keyboard"). */
function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  const at = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="text-white/70">{text.slice(at, at + q.length)}</span>
      {text.slice(at + q.length)}
    </>
  );
}

const MORE = 24;
const heading = "font-lexend-giga text-[24px] leading-[1.2] text-white";
const fade =
  "transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
const listLink =
  "font-lexend-deca text-[20px] font-light leading-[1.2] whitespace-nowrap text-white transition-opacity hover:opacity-80";

/**
 * Search overlay – Figma frame "Search" (1440×720). Covers the hello bar and the
 * main navigation, then drops a 608px results panel below them.
 */
export default function SearchOverlay({
  open,
  onClose,
}: {
  /** false while the overlay fades out after closing */
  open: boolean;
  onClose: () => void;
}) {
  const { search, logos } = useChrome();
  const inputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  /** How many matching products the panel shows; "Show more results" adds another batch */
  const [limit, setLimit] = useState(MORE);
  const type = (text: string) => {
    setQuery(text);
    setLimit(MORE);
  };
  const { catalogue, loaded } = useCatalogue();

  /*
   * The results show in this panel (no results page). With nothing typed, it shows the CMS's suggestions,
   * featured products and pages. Typing filters them, and the products become the catalogue's matches (every
   * product and version, see searchCatalogue()), scrolling inside the panel. A suggestion fills the search box.
   * While typing, only the sections with results show: products alone, pages alone, or a "no results" line.
   */
  const q = query.trim();
  const has = (text: string) => text.toLowerCase().includes(q.toLowerCase());
  const suggestions = q ? search.suggestions.filter(has) : search.suggestions;
  const pages = q ? search.pages.filter((p) => has(p.label)) : search.pages;
  const hits = q ? searchCatalogue(catalogue, q) : [];
  const products: SearchProduct[] = q
    ? hits
        .slice(0, limit)
        .map((h) => ({
          name: h.name,
          category: h.categoryLabel,
          line: h.range === "office" ? "Office" : "Game",
          href: h.href,
          image: h.image.src,
          imageHeight: Math.min(128, Math.round((186 * h.image.height) / h.image.width) || 128),
        }))
    : search.products;
  const status = q && (
    <p aria-live="polite" className="font-lexend-deca text-[16px] font-light leading-[1.2] text-white/70">
      {!loaded
        ? "Searching…"
        : hits.length
          ? `${hits.length} ${hits.length === 1 ? "product" : "products"} for “${q}”`
          : ""}
    </p>
  );
  const showSuggestions = suggestions.length > 0;
  const showProducts = !q || !loaded || hits.length > 0;
  const showPages = pages.length > 0;
  const nothing = !showSuggestions && !showProducts && !showPages && (
    <p aria-live="polite" className="font-lexend-deca text-[18px] font-light leading-[1.3] text-white/70">
      No results for “{q}”. Try a model number (K552) or a shorter word (mouse).
    </p>
  );
  const showMore = hits.length > limit && (
    <button
      type="button"
      onClick={() => setLimit((n) => n + MORE)}
      className="w-full cursor-pointer rounded-[16px] border border-white/45 py-3 font-lexend-deca text-[16px] font-light text-white transition-colors hover:bg-white/10"
    >
      Show more results ({hits.length - limit} more)
    </button>
  );

  useEffect(() => {
    (matchMedia("(min-width: 1024px)").matches ? inputRef : mobileInputRef).current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Results are already showing as you type; Enter just closes the phone keyboard
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur();
  };

  return (
    <>
      {/* Mobile: full-screen sheet, same content stacked in one column (no Figma frame for this state) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        inert={!open}
        className={`fixed inset-0 z-50 overflow-y-auto bg-graphite ${fade} starting:-translate-y-3 starting:opacity-0 lg:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="sticky top-0 flex h-16 items-center gap-3 bg-charcoal px-4">
          <form role="search" onSubmit={submit} className="flex h-10 min-w-0 flex-1 items-center rounded-[10px] shadow-[inset_0_0_0_1px_#c5c5c7]">
            <input
              ref={mobileInputRef}
              type="search"
              value={query}
              onChange={(e) => type(e.target.value)}
              placeholder="Search"
              aria-label="Search products"
              className="h-full min-w-0 flex-1 bg-transparent pl-3 font-inter text-[16px] text-[#b7b7b7] outline-none placeholder:text-[#b7b7b7]/70 [&::-webkit-search-cancel-button]:hidden"
            />
            <button type="submit" aria-label="Search" className="relative h-[38px] w-12 shrink-0 cursor-pointer">
              <Image src="/icons/search-tag.svg" alt="" width={48} height={38} className="absolute inset-0" />
              <Image src="/icons/search-tag-icon.svg" alt="" width={19} height={19} className="absolute left-[19px] top-[10px]" />
            </button>
          </form>
          <button type="button" aria-label="Close search" onClick={onClose} className="flex shrink-0 cursor-pointer items-center">
            <Image src="/icons/close.svg" alt="" width={24} height={24} />
          </button>
        </div>

        <div className="flex flex-col gap-8 px-4 pt-6 pb-10">
          {nothing}
          {showSuggestions && (
            <section className="flex flex-col gap-4">
              <p className="font-lexend-giga text-[20px] leading-[1.2] text-white">Suggestions</p>
            <ul className="flex flex-col gap-4">
              {/* API: dynamic data – search suggestions */}
              {suggestions.map((s) => (
                <li key={s}>
                  <button type="button" onClick={() => type(s)} className={`${listLink} cursor-pointer text-left text-[18px]`}>
                    <Highlight text={s} query={query} />
                  </button>
                </li>
              ))}
            </ul>
            </section>
          )}

          {showProducts && (
            <section className="flex flex-col gap-4">
              <p className="font-lexend-giga text-[20px] leading-[1.2] text-white">Products</p>
            {status}
            <ul className="flex flex-col gap-3">
              {/* API: dynamic data – search results – products */}
              {products.map((p, i) => (
                <li key={`${p.href}-${i}`}>
                  <Link
                    href={p.href}
                    onClick={onClose}
                    className="flex h-28 items-center justify-between gap-3 rounded-[16px] bg-charcoal py-3 pr-4 pl-3"
                  >
                    <Image
                      src={p.image}
                      alt={p.name}
                      width={186}
                      height={p.imageHeight}
                      className="h-auto w-[45%] max-w-[186px] shrink-0 drop-search-product"
                    />
                    <span className="flex flex-col items-end gap-1.5 text-right">
                      <span className="font-lexend-deca text-[16px] leading-[1.2] text-white">{p.name}</span>
                      <span className="flex items-center gap-2 font-lexend text-[14px] font-light leading-[1.2]">
                        <span className="text-white/70">{p.category}</span>
                        <span aria-hidden className="h-4 w-px bg-white" />
                        <span className="text-dragon">{p.line}</span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {showMore}
            </section>
          )}

          {showPages && (
            <section className="flex flex-col gap-4">
              <p className="font-lexend-giga text-[20px] leading-[1.2] text-white">Pages</p>
            <ul className="flex flex-col gap-4">
              {/* API: dynamic data – search results – pages */}
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} onClick={onClose} className={`${listLink} text-[18px] whitespace-normal`}>
                    <Highlight text={p.label} query={query} />
                  </Link>
                </li>
              ))}
            </ul>
            </section>
          )}
        </div>
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        inert={!open}
        className={`absolute inset-x-0 top-0 z-30 hidden ${fade} starting:opacity-0 lg:block ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* Click-away layer */}
        <button
          type="button"
          aria-label="Close search"
          tabIndex={-1}
          onClick={onClose}
          className="fixed inset-0 cursor-default"
        />

        {/* Hello bar slot turns charcoal */}
        <div className="relative h-10 bg-charcoal" />

        {/* Navigation row: logo · search field · close */}
        <div className="relative z-10 bg-charcoal">
          <div className="page-frame flex items-center justify-between px-[120px] py-4">
            <Link href="/" aria-label="Redragon home" onClick={onClose} className="flex h-10 items-center">
              <Image
                src={logos.main}
                alt="Redragon"
                width={143}
                height={98}
                className="h-[98px] w-[143px] max-w-none object-contain"
              />
            </Link>

            <form role="search" onSubmit={submit} className="mx-10 flex h-10 w-full max-w-[640px] items-center rounded-[10px] shadow-[inset_0_0_0_1px_#c5c5c7]">
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => type(e.target.value)}
                placeholder="Search"
                aria-label="Search products"
                className="h-full min-w-0 flex-1 bg-transparent pl-3 font-inter text-[14px] leading-[17px] text-[#b7b7b7] outline-none placeholder:text-[#b7b7b7]/70 [&::-webkit-search-cancel-button]:hidden"
              />
              <button type="submit" aria-label="Search" className="relative h-[38px] w-12 shrink-0 cursor-pointer transition-opacity hover:opacity-90">
                <Image src="/icons/search-tag.svg" alt="" width={48} height={38} className="absolute inset-0" />
                <Image src="/icons/search-tag-icon.svg" alt="" width={19} height={19} className="absolute left-[19px] top-[10px]" />
              </button>
            </form>

            <button type="button" aria-label="Close search" onClick={onClose} className="flex cursor-pointer items-center">
              <Image src="/icons/close.svg" alt="" width={24} height={24} />
            </button>
          </div>
        </div>

        {/* Results panel */}
        <div
          className={`relative h-[608px] bg-graphite shadow-[0_20px_28px_rgba(0,0,0,0.25)] ${fade} starting:-translate-y-4 ${
            open ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <div
            className={`page-frame grid h-full gap-x-4 px-[120px] pt-6 pb-8 ${
              (showSuggestions || showPages) && showProducts ? "grid-cols-[389px_minmax(0,1fr)]" : "grid-cols-1"
            }`}
          >
            {nothing}
            {(showSuggestions || showPages) && (
            <div className="flex min-h-0 min-w-0 flex-col">
              {showSuggestions && (
              <>
              {/* Suggestions */}
              <p className={heading}>Suggestions</p>
              <ul className="mt-9 flex flex-col gap-6">
                {/* API: dynamic data – search suggestions */}
                {suggestions.map((s) => (
                  <li key={s}>
                    <button type="button" onClick={() => type(s)} className={`${listLink} cursor-pointer text-left`}>
                      <Highlight text={s} query={query} />
                    </button>
                  </li>
                ))}
              </ul>
              </>
              )}

              {showPages && (
              <>
              {/* Pages */}
              <p className={`${heading} ${showSuggestions ? "mt-auto" : ""}`}>Pages</p>
              <ul className="mt-9 flex min-h-0 flex-col gap-6 overflow-y-auto">
                {/* API: dynamic data – search results – pages */}
                {pages.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} onClick={onClose} className={listLink}>
                      <Highlight text={p.label} query={query} />
                    </Link>
                  </li>
                ))}
              </ul>
              </>
              )}
            </div>
            )}

            {showProducts && (
            <div className="flex min-h-0 min-w-0 flex-col">
              {/* Products: the matches scroll inside the panel */}
              <div className="flex items-baseline justify-between gap-6">
                <p className={heading}>Products</p>
                {status}
              </div>
              <ul className="mt-9 grid min-h-0 grid-cols-2 content-start gap-4 overflow-y-auto overscroll-contain pr-2">
                {/* API: dynamic data – search results – products */}
                {products.map((p, i) => (
                  <li key={`${p.href}-${i}`}>
                    <Link
                      href={p.href}
                      onClick={onClose}
                      className="grid h-[152px] grid-cols-[186px_minmax(0,1fr)] items-center gap-5 rounded-[16px] bg-charcoal py-3 pr-4 pl-3 transition-colors hover:bg-[#2a2a2a]"
                    >
                      {/* Photo frame: the whole product always fits inside it */}
                      <span className="relative h-full">
                        <Image src={p.image} alt={p.name} fill sizes="186px" className="object-contain drop-search-product" />
                      </span>
                      <span className="flex min-w-0 flex-col gap-1.5">
                        <span className="line-clamp-2 text-right font-lexend-deca text-[20px] leading-[1.2] text-white">{p.name}</span>
                        <span className="flex items-center justify-end gap-2 font-lexend text-[16px] font-light leading-[1.2]">
                          <span className="text-white/70">{p.category}</span>
                          <span aria-hidden className="h-[19px] w-px bg-white" />
                          <span className="text-dragon">{p.line}</span>
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
                {showMore && <li className="col-span-2">{showMore}</li>}
              </ul>
            </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
