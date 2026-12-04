"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import AddProductModal from "@/components/compare/AddProductModal";
import { compareId, findCompareProduct } from "@/data/compare";
import type { GamingProduct } from "@/data/gaming";
import { COMPARE_MAX, COMPARE_MIN, removeFromCompare, setCompareReturn, useCompareState } from "@/lib/compare";
import { useCatalogue } from "@/lib/catalogue";

/** × in a 24px box (Figma "Selected item" close control) */
function Cross() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5 lg:size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

const chip = "flex h-10 shrink-0 items-center rounded-[4px] lg:h-16 lg:w-[224px]";

function SelectedChip({ product }: { product: GamingProduct }) {
  return (
    <li className={`${chip} max-w-[70%] gap-2.5 bg-[#2a2a2f] pr-2 pl-3.5 lg:max-w-none lg:pr-6 lg:pl-[15px]`}>
      {/* API: dynamic data – product name */}
      <span className="min-w-0 flex-1 truncate font-lexend-deca text-[13px] leading-[18px] font-medium uppercase text-white lg:text-[14px]">
        {product.name}
      </span>
      <button
        type="button"
        aria-label={`Remove ${product.name} from comparison`}
        onClick={() => removeFromCompare(compareId(product))}
        className="shrink-0 cursor-pointer text-[#bababa] hover:text-white"
      >
        <Cross />
      </button>
    </li>
  );
}

/**
 * Figma "Problem Screen in website" › "Razer-inspired selected-product compare bar" (1440×120): a thin red cap,
 * "Ready to compare / 2 of 3 selected", the picked products as 224×64 tiles with a ×, an "Optional third" slot and
 * "Compare 2 products". Pinned to the bottom of the screen.
 */
export default function CompareBar() {
  const router = useRouter();
  const pathname = usePathname();
  const { ids } = useCompareState();
  const [adding, setAdding] = useState(false);

  // API: dynamic data – selected products
  const { catalogue } = useCatalogue(ids.length > 0);
  const products = ids.map((id) => findCompareProduct(catalogue, id)).filter((p) => p !== undefined);
  if (products.length === 0 || pathname.startsWith("/compare")) return null;

  const ready = products.length >= COMPARE_MIN;
  const compare = () => {
    setCompareReturn(window.location.pathname + window.location.search);
    router.push("/compare/");
  };

  return (
    <>
      {/* Keeps the end of the page clear of the fixed bar */}
      <div aria-hidden className="h-[168px] lg:h-[124px]" />
      <section
        aria-label="Compare products"
        className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-crimson bg-[#17171b] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="page-frame flex flex-col gap-3 px-4 py-3 lg:h-[116px] lg:flex-row lg:items-center lg:gap-0 lg:px-[120px] lg:py-0">
          <div className="flex items-center justify-between gap-3 lg:contents">
            <div className="min-w-0 lg:w-[248px] lg:shrink-0 lg:pr-3">
              <p className="font-lexend-deca text-[13px] leading-5 font-semibold tracking-[0.06em] uppercase text-white lg:text-[14px] lg:leading-[19px]">
                {ready ? "Ready to compare" : "Select one more"}
              </p>
              <p className="mt-0.5 font-lexend-deca text-[11px] leading-4 tracking-[0.06em] uppercase text-[#adb0b8] lg:mt-2.5 lg:text-[12px]">
                {products.length} of {COMPARE_MAX} selected
              </p>
            </div>
            <button
              type="button"
              disabled={!ready}
              onClick={compare}
              className={`h-11 shrink-0 rounded-[4px] px-4 font-lexend-deca text-[13px] leading-[18px] font-semibold tracking-[0.06em] uppercase transition-colors lg:order-last lg:ml-auto lg:h-16 lg:w-[231px] lg:px-0 lg:text-[14px] ${
                ready ? "cursor-pointer bg-dragon text-white hover:bg-[#c3151c]" : "cursor-not-allowed bg-graphite text-[#949494]"
              }`}
            >
              {ready ? `Compare ${products.length} products` : "Compare"}
            </button>
          </div>
          <ul className="flex min-w-0 gap-2 overflow-x-auto [scrollbar-width:none] lg:gap-4 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
            {products.map((product) => (
              <SelectedChip key={compareId(product)} product={product} />
            ))}
            {products.length < COMPARE_MAX && (
              <li className="shrink-0">
                <button
                  type="button"
                  onClick={() => setAdding(true)}
                  className={`${chip} cursor-pointer justify-center gap-3 border border-[#3a3a40] bg-[#202025] px-3.5 font-lexend-deca text-[13px] leading-[18px] font-medium tracking-[0.06em] uppercase text-[#b9bcc3] hover:text-white lg:text-[14px]`}
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="size-5 lg:size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M12 4v16M4 12h16" />
                  </svg>
                  {ready ? "Optional third" : "Add product"}
                </button>
              </li>
            )}
          </ul>
        </div>
      </section>
      {adding && <AddProductModal onClose={() => setAdding(false)} />}
    </>
  );
}
