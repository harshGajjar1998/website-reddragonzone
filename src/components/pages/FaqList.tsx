"use client";

import Image from "next/image";
import { useState } from "react";
import Collapse from "@/components/ui/Collapse";

type Faq = { q: string; a: string[] };

/** Figma FAQ accordion – 720px cards, one open at a time (the second starts open, as designed). */
export default function FaqList({ faqs, defaultOpen = 1 }: { faqs: Faq[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <ul className="flex w-full flex-col gap-4 lg:w-[720px] lg:gap-6">
      {/* API: dynamic data – FAQs */}
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.q} className="rounded-[10px] bg-[#f6f6f6] shadow-[inset_0_0_0_1px_#1a1a1a]">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex min-h-[72px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left lg:min-h-[92px] lg:gap-6 lg:px-8 lg:py-6"
            >
              <span className="min-w-0 flex-1 font-lexend-deca text-[16px] font-medium leading-[1.5] tracking-[-0.26px] text-black lg:text-[17px]">
                {f.q}
              </span>
              <Image
                src={isOpen ? "/icons/pages/faq-open.svg" : "/icons/pages/faq-closed.svg"}
                alt=""
                width={24}
                height={24}
                className="shrink-0"
              />
            </button>
            {/* The answer starts below the question (no negative margin), with the card's own padding around it */}
            <Collapse open={isOpen} id={`faq-${i}`}>
              <div className="flex flex-col gap-3 border-t border-[#1a1a1a]/10 px-5 pt-4 pb-5 lg:mx-8 lg:px-0 lg:pt-5 lg:pb-7">
                {f.a.map((line) => (
                  <p key={line} className="font-lexend-deca text-[15px] font-light leading-[1.6] tracking-[-0.18px] text-[#4f5153] lg:text-[16px]">
                    {line}
                  </p>
                ))}
              </div>
            </Collapse>
          </li>
        );
      })}
    </ul>
  );
}
