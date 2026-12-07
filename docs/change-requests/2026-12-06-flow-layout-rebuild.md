# Sections rebuilt with standard flow layout and photo frames

## Problem
On 2026-12-06 the owner found product photos cut off at section edges (`UI-Errors/6.png`, the home Gaming/Office split)
and asked for a standard HTML/CSS build, with "no half measures". Most sections placed text and photos at absolute pixel
positions copied from Figma, and many photos were oversized or hard-cropped (fixed `crop` percentages,
`w-[171%]`, `object-cover` on cut-outs).

Any CMS photo with a different shape or with extra items (USB receivers, cables) therefore spilled out or was cut.

## Approach
Each section is now built from flex/grid containers:
- **Copy** sits in a column and wraps.
- **Photos** sit in a padded frame and use `object-contain`, so the whole product always shows, whatever image the CMS
  supplies.
- **Decoration** (ghost words, watermarks, patterns, outlined model names, glow) stays absolutely positioned, behind
  the content and clipped by its own section.
- **Photographs and banners** keep `object-cover`, the normal way to fill a frame with a photo.

The 1440px design width and the zoom for 1024–1440px are unchanged.

## Files
- **Home:**
  - `CategorySplitSection` (two-column panels, framed photos, phones too);
  - `CategoryCard` and `ProductCategoriesSection` (one card component; the photo frame still rises above the card);
  - `FeaturedProductsSection` (slide = copy column + photo frame);
  - `HeroSection` (copy, photo frame and thumbnail column grid);
  - `ExplodedViewSection` (heading in flow).
- **Shared:** `MobileProductHero` (photo row grid).
- **Gaming:**
  - `FeaturedHero`, `CategoryHero`, `CategorySlider` tiles;
  - `FeaturedProductsGrid` cards (flex column; decoration layers dropped, the product photo kept);
  - `FeaturedShowcase` cards;
  - `LatestGearSection` (products move between three fixed frames instead of computed transforms);
  - `ProductOverview` (version buttons wrap; gallery drops fixed crops);
  - `ExplodedBlueprint` heading;
  - `CategoryListing` filter labels (full line height).
- **Office:**
  - `OfficeHero` (the keyboard fan is one scalable picture; phones show the whole fan under the title, replacing the
    three cropped keyboards);
  - `OfficeCategoryGrid`, `OfficeCategoryHero`, `OfficeSpecHero`, `OfficeShowcase`;
  - `BlueprintSection` (on phones the wide blueprint scrolls sideways instead of being cropped).
- **Pages:**
  - `SupportCenter` (tiles, download cards, hero copy);
  - `ProductDownloads` (render frame);
  - `StoreFinder` store rows;
  - `PressCoverage` card footer;
  - `StillNeedHelp` banner.
- **Other:**
  - `ProductPanel` product card;
  - `CompareView` product header and `ComparePicker` tiles;
  - `MegaMenu` tiles;
  - `SearchOverlay` panel;
  - `GearFinder` art frame.

## Verify
- `npx tsc --noEmit`.
- Re-run the in-browser clipping audit on staging. For each page and width (375, 768, 1024, 1440, 1920), it checks:
  - whether any product cut-out's visible pixels are cut by a clipping ancestor or the window;
  - whether any text is clipped;
  - whether the page scrolls sideways.
- Look over the home page, the Gaming and Office landing pages, a category page, a product page, Support, Where to
  buy and Compare on a phone and on a desktop.

## Follow-up after the first audit on staging (2026-12-07)
- `OfficeHero` desktop: the title starts 16px higher, so the keyboard fan fits inside the 688px hero.
- `SegmentedControl` (Support FAQ tabs and others): labels wrap instead of being cut on narrow phones.
- `KeyFeatures` strip and the `ProductOverview` gallery: images fit inside their cells (`object-contain`). CMS slots
  have fixed sizes, so a correctly sized photo still fills its cell, and a cut-out (e.g. RIO K771BGP) is no longer
  cropped. A designed `crop` no longer forces a photo to fill the cell.
- Not changed, by design: in sideways-scrolling rows (social wall, product gallery on phones, office spotlight cards,
  "New Gears"), the next card peeking in at the edge is how you know you can scroll.
- Staging IP lock: the owner's address changed to 49.36.122.216. The live `.htaccess` and the repo variable
  `STAGING_ALLOW_IPS` are updated.
