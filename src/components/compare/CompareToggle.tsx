"use client";

import { compareId } from "@/data/compare";
import { compareGroup, compareGroupLabel, type GamingProduct } from "@/data/gaming";
import { addToCompare, compareBlock, removeFromCompare, useCompareState } from "@/lib/compare";

/**
 * "Compare" checkbox on product cards. Greyed out once the maximum is selected, and in a combined category
 * (Content Creation, PC Components…) for products of another kind than those already picked.
 */
export default function CompareToggle({ product, className = "" }: { product: GamingProduct; className?: string }) {
  const state = useCompareState();
  const id = compareId(product);
  const checked = state.ids.includes(id);
  const group = compareGroup(product);
  const blocked = checked ? null : compareBlock(state, id, group);
  const disabled = !!blocked;

  return (
    <label
      title={blocked ?? undefined}
      className={`flex items-center gap-2 font-lexend text-[12px] leading-4 text-ink ${
        disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"
      } ${className}`}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={`Compare ${product.name}${blocked ? ` (${blocked})` : ""}`}
        onChange={() => (checked ? removeFromCompare(id) : addToCompare(id, group, compareGroupLabel(product)))}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={`flex size-4 shrink-0 items-center justify-center border peer-focus-visible:ring-2 peer-focus-visible:ring-crimson peer-focus-visible:ring-offset-2 ${
          checked ? "border-crimson bg-crimson" : "border-ink/80 bg-white"
        }`}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      Compare
    </label>
  );
}
