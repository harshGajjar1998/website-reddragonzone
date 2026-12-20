import type { ProductLabel } from "@/data/gaming";

/** 16×16 icons: a star (Featured), sparkles (New Arrivals), a flame (Best Sellers), a tag for any other */
const ICONS: Record<string, string> = {
  featured: "M8 1.2l2.06 4.3 4.74.63-3.47 3.28.86 4.7L8 11.83l-4.19 2.28.86-4.7L1.2 6.13l4.74-.63z",
  "new-arrivals": "M6.4 2.2l1.35 3.85L11.6 7.4 7.75 8.75 6.4 12.6 5.05 8.75 1.2 7.4l3.85-1.35zM12.3 9.6l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7zM12.4 1.2l.55 1.45 1.45.55-1.45.55-.55 1.45-.55-1.45-1.45-.55 1.45-.55z",
  "best-sellers": "M8.6 1c.4 2.5 4.6 4.2 4.6 8.4A5.2 5.2 0 0 1 8 14.8a5.2 5.2 0 0 1-5.2-5.3c0-2 1-3.4 2-4.4.1 1.2.6 2 1.4 2.4C6 4.8 6.9 2.5 8.6 1z",
};
const TAG = "M1.6 2.6v4.7l7.3 7.3 5.7-5.7-7.3-7.3H2.6a1 1 0 0 0-1 1zM4.7 5.8a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z";

/** The first tag of a card carries its name; the ones after it show their icon only, so the row always fits. */
export default function TagBadges({ labels, named = 1, className = "" }: { labels?: ProductLabel[]; named?: number; className?: string }) {
  if (!labels?.length) return null;
  return (
    <ul aria-label="Tags" className={`pointer-events-none flex gap-1 ${className}`}>
      {labels.map((l, i) => (
        <li
          key={l.name}
          className={`flex h-6 items-center justify-center gap-1 rounded-[4px] font-lexend text-[11px] font-medium leading-none whitespace-nowrap ${
            i < named ? "px-2" : "w-6"
          } ${l.key === "featured" ? "bg-crimson text-white" : "bg-ink text-white"}`}
        >
          <svg aria-hidden viewBox="0 0 16 16" width="12" height="12" fill="currentColor" fillRule="evenodd" className="shrink-0">
            <path d={ICONS[l.key] ?? TAG} />
          </svg>
          <span className={i < named ? "" : "sr-only"}>{l.name}</span>
        </li>
      ))}
    </ul>
  );
}
