"use client";

import type { ReactNode } from "react";
import { allowOnce, decide, useConsent, type Service } from "@/lib/consent";

/**
 * Holds back a map or player from another company until the visitor allows it: for now, or always.
 * Fills its parent, so the design's box keeps its size either way.
 */
export default function ExternalContent({ service, what, dark, children }: { service: Service; what: "map" | "video"; dark?: boolean; children: ReactNode }) {
  const { external, once } = useConsent();
  if (external || once.includes(service)) return children;

  return (
    <div
      className={`flex size-full flex-col items-center justify-center gap-4 overflow-y-auto p-5 text-center font-lexend-deca ${
        dark ? "rounded-[6px] bg-[#1c2026] text-[#bdc3cc]" : "text-[#55585e]"
      }`}
    >
      <p className="max-w-[340px] text-[14px] leading-[1.5]">
        This {what} comes from {service}, which can set cookies and see your IP address.
      </p>
      <button
        type="button"
        onClick={() => allowOnce(service)}
        className="h-11 cursor-pointer rounded-[4px] bg-crimson px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#c3151c]"
      >
        Show {what}
      </button>
      <button type="button" onClick={() => decide(true)} className="cursor-pointer text-[13px] underline underline-offset-2">
        Always show maps and videos
      </button>
    </div>
  );
}
