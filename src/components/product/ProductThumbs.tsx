"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/data/gaming";

const arrow =
  "hidden size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-[0_1px_6px_rgb(0_0_0/0.2)] disabled:cursor-default disabled:opacity-40 sm:flex";

function Arrow({ d }: { d: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/** The small photos under the main one: square blocks in a sideways row, three at a time with arrows (swipe on phones). */
export default function ProductThumbs({ photos, onOpen, className = "" }: { photos: GalleryImage[]; onOpen: (i: number) => void; className?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const many = photos.length > 4;

  const measure = useCallback(() => {
    const el = track.current;
    if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
  }, []);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollBy({ left: dir * el.clientWidth, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div className={`flex min-w-0 flex-col items-center gap-3 ${className}`}>
      <div className="flex w-full min-w-0 items-center justify-center gap-3">
        {many && (
          <button type="button" aria-label="Previous photos" disabled={edge.start} onClick={() => go(-1)} className={arrow}>
            <Arrow d="M13 4l-6 6 6 6" />
          </button>
        )}
        <ul
          ref={track}
          onScroll={measure}
          aria-label="More photos"
          className={`flex min-w-0 snap-x snap-mandatory scroll-px-0.5 gap-3 overflow-x-auto overscroll-x-contain p-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${many ? "w-full sm:w-[292px]" : ""}`}
        >
          {photos.slice(1).map((photo, i) => (
            <li key={photo.src} className="size-20 shrink-0 snap-start sm:size-[88px]">
              <button
                type="button"
                aria-label={`Open photo ${i + 2} of ${photos.length}`}
                onClick={() => onOpen(i + 1)}
                className="relative block size-full cursor-zoom-in rounded-[8px] bg-white/85 ring-1 ring-black/10 hover:ring-2 hover:ring-crimson focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dragon"
              >
                <Image src={photo.src} alt="" fill sizes="88px" className="object-contain p-1.5" />
              </button>
            </li>
          ))}
        </ul>
        {many && (
          <button type="button" aria-label="Next photos" disabled={edge.end} onClick={() => go(1)} className={arrow}>
            <Arrow d="M7 4l6 6-6 6" />
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={() => onOpen(0)}
        className="min-h-11 cursor-pointer rounded-full bg-white px-5 font-lexend text-[14px] font-medium text-ink ring-1 ring-black/10 hover:text-crimson"
      >
        View all {photos.length} photos
      </button>
    </div>
  );
}
