"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import TabSlider from "@/components/ui/TabSlider";
import type { GearCard, HomeGears } from "@/data/home";
import CategoryCard from "./CategoryCard";

type Tab = "game" | "office";

const tabText = "px-8 py-[14px] font-lexend-deca text-[14px] font-bold leading-normal";

/*
  Motion (globals.css): every element is a `.piece` that assembles when its tab panel turns active –
  cards rise from the bottom, ghost words slide in from the left, products from the right – staggered
  card by card. Products are `.card-art`, zooming while their card (`group/card`) is hovered.
*/

/** Stagger between cards (ms) */
const STEP = 120;
/** The design faces the gaming keyboard the other way */
const flipped = (tab: "game" | "office", i: number) => tab === "game" && i === 2;

// API: dynamic data – gaming category cards (CMS homepage "Category cards" section)
/** Game tab – 2×2 grid of 592×176 cards; the row gap leaves room for the photos rising above each card. */
function GameGears({ cards }: { cards: GearCard[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-[104px]">
      {cards.slice(0, 4).map((card, i) => (
        <CategoryCard key={card.href + i} card={card} delay={i * STEP} flip={flipped("game", i)} />
      ))}
    </div>
  );
}

// API: dynamic data – office category cards (CMS homepage "Category cards" section)
/** Office tab – Figma "Section 4" (node 2529:6739): a tall Mice card on the left, two cards stacked on the right. */
function OfficeGears({ cards }: { cards: GearCard[] }) {
  return (
    <div className="grid grid-cols-2 grid-rows-[176px_176px] gap-x-4 gap-y-[104px]">
      {cards.slice(0, 3).map((card, i) => (
        <CategoryCard key={card.href + i} card={card} size={i === 0 ? "tall" : "wide"} delay={i * STEP} className={i === 0 ? "row-span-2" : ""} />
      ))}
    </div>
  );
}

/** Mobile (Figma "Home Mobile version" screen 4): stacked cards; the gap leaves room for the rising photos. */
function MobileGears({ cards, tab }: { cards: GearCard[]; tab: "game" | "office" }) {
  return (
    <ul className="flex flex-col gap-12">
      {cards.map((card, i) => (
        <li key={card.href + i}>
          <CategoryCard card={card} size="mobile" delay={i * 100} flip={flipped(tab, i)} />
        </li>
      ))}
    </ul>
  );
}

/** Figma "Section 4" – Discover Our Products / Choose Your Gears (1440×800). */
// API: dynamic data – headings and cards (via props)
export default function ProductCategoriesSection({ gears }: { gears: HomeGears }) {
  const [tab, setTab] = useState<Tab>("game");

  const tabButton = (value: Tab, label: string) => (
    <Button
      role="tab"
      aria-selected={tab === value}
      aria-controls="gears-panel"
      variant="outline"
      onClick={() => setTab(value)}
      className={tabText}
    >
      {label}
    </Button>
  );

  const mobileTab = (value: Tab, label: string) => (
    <Button
      role="tab"
      aria-selected={tab === value}
      aria-controls="gears-panel-mobile"
      variant="outline"
      onClick={() => setTab(value)}
      className="h-8 px-5 font-lexend-deca text-[12px] font-bold leading-normal"
    >
      {label}
    </Button>
  );

  return (
    <section className="bg-silver-mobile overflow-hidden lg:bg-silver">
      <div className="mobile-frame px-4 pt-8 pb-6 lg:hidden">
        <p className="font-lexend-giga text-[20px] font-semibold leading-[1.2] text-dragon">{gears.eyebrow}</p>
        <h2 className="mt-1.5 font-lexend-exa text-[28px] font-medium leading-[1.2] text-ink">{gears.title}</h2>
        <div role="tablist" aria-label="Product line" className="mt-[14px] flex gap-3">
          {mobileTab("game", "Game")}
          {mobileTab("office", "Office")}
        </div>
        <TabSlider
          id="gears-panel-mobile"
          active={tab}
          className="mt-[72px]"
          panels={[
            { key: "game", content: <MobileGears cards={gears.gaming} tab="game" /> },
            { key: "office", content: <MobileGears cards={gears.office} tab="office" /> },
          ]}
        />
      </div>

      <div className="page-frame hidden h-[800px] px-[120px] pt-20 lg:block">
        <div className="flex items-end justify-between">
          <SectionHeading eyebrow={gears.eyebrow} title={gears.title} />
          <div role="tablist" aria-label="Product line" className="flex gap-6">
            {tabButton("game", "Game")}
            {tabButton("office", "Office")}
          </div>
        </div>

        <TabSlider
          id="gears-panel"
          active={tab}
          className="mt-[109px]"
          panels={[
            { key: "game", content: <GameGears cards={gears.gaming} /> },
            { key: "office", content: <OfficeGears cards={gears.office} /> },
          ]}
        />
      </div>
    </section>
  );
}
