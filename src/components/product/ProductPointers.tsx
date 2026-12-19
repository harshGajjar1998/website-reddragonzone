"use client";

import Image from "next/image";
import { useState } from "react";
import ProductPanel, { type PanelId } from "@/components/product/ProductPanel";
import { Button } from "@/components/ui/Button";
import type { GamingProduct } from "@/data/gaming";

const POINTERS: { id: PanelId; label: string }[] = [
  // Specifications, Materials & Sustainability and In the Box, as sections of one panel
  { id: "details", label: "Product Details" },
  { id: "manuals", label: "Manuals & Software" },
];

/** The product page's links and its "Where to Buy" button; each opens its side panel. */
export default function ProductPointers({ product, className = "" }: { product: GamingProduct; className?: string }) {
  const [panel, setPanel] = useState<PanelId | null>(null);

  return (
    <>
      <div className={`flex flex-col items-start ${className}`}>
        {POINTERS.map(({ id, label }) => (
          <button key={id} type="button" aria-haspopup="dialog" onClick={() => setPanel(id)} className="flex min-h-11 cursor-pointer items-center gap-3 lg:min-h-10">
            <span className="font-lexend text-[16px] leading-[1.2] font-medium whitespace-nowrap text-ink">{label}</span>
            <Image src="/icons/gaming/accordion-chevron.svg" alt="" width={16} height={16} />
          </button>
        ))}
        <Button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setPanel("buy")}
          className="mt-4 h-[50px] w-full px-7 font-lexend-deca text-[16px] leading-5 font-semibold tracking-[1px] sm:w-auto"
        >
          Where to Buy
        </Button>
      </div>
      {panel && <ProductPanel panel={panel} product={product} onClose={() => setPanel(null)} />}
    </>
  );
}
