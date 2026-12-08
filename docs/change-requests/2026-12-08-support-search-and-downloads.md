# Support page: live product search, real manuals and software list, heading spacing

## Problem (owner review, `UI-Errors/13–15.png`)
- **13, hero search:**
  - The hero search had no suggestions. "Find" opened the Finder only for one exact product.
  - Words like "Keyboard" or "Mice" found nothing.
- **14, list heading:** "Manuals & Software's" and "Features Products" were absolutely positioned on top of each
  other, so the two lines overlapped.
- **15, manuals and software list:**
  - The list was the CMS "Downloads" collection: 10 placeholder entries copied from the design (three products
    repeated, "Keywords" as the label, `#` links).
  - Meanwhile 551 products have real manuals and drivers in the CMS (Drivers & firmware).

## Changes
- **`components/pages/SupportCenter.tsx`:**
  - **List:** built from the live catalogue (`useCatalogue`). It shows every product that has at least one file,
    with its category.
    - "Software" opens the Finder at the product's software, driver or firmware. "Manual" opens its manual.
    - A type the product has no file for is greyed out.
  - **Filtering:**
    - The list search filters as you type, with a live count ("N products with manuals or software for
      'keyboard'") and a "Clear search and filters" link.
    - Category tiles filter by the product's category.
    - "Load More" pages by 8.
  - **Hero search (`HeroSearch`):** typing lists up to 8 real products in a drop-down, each with its photo, category
    and which files it has.
    - Arrow keys and Enter work, and Escape closes the list. Clicking a product opens its downloads in the Finder.
    - "Find" opens the product when the text names one (exact name or model, or a single match). Otherwise, for
      example "Keyboard", it filters the list below and scrolls to it.
    - "Show all N products" does the same.
  - **List heading:** the two lines now stack in normal flow with a 16 px gap and no absolute positioning.
  - **Copy:** "Manuals & Software" (not "Software's"); the subheading is "Find your product".
  - The hero no longer clips its content, so the drop-down can extend below it. The photo is clipped in its own
    layer instead.
- **`lib/search.ts`:** each category also matches everyday words (`CATEGORY_WORDS`):
  - "mouse" finds Mice;
  - "controller" finds Gamepads;
  - "headphones" finds Headsets.

  This applies to the header search panel too.
- **`app/support/page.tsx`:** no longer passes the CMS "Downloads" entries.
- **Same spacing problem elsewhere:**
  - Home "New Gears / Featured Products" heading: now a flex column with a gap, no absolute positioning; the
    typo "Features" is fixed.
  - Contact page: the title and subtitle are grouped in one positioned block, so a two-line CMS title pushes the
    subtitle down instead of covering it.

## Not changed
- The CMS "Downloads" collection (10 placeholder entries) is no longer used by the website. Hide or delete it in the
  CMS once the owner agrees.

## Verify
- `npx tsc --noEmit` passes.
- `/support/`:
  - Type "k55" in the hero search: K552 products appear in a drop-down. Click one: the Finder opens with its files.
  - Type "keyboard" and press Find: the page scrolls to the list, filtered to keyboards with a count.
  - "mouse" lists mice.
- The list shows real products; Software and Manual open the Finder at that section.
- Selecting the Mice tile filters to mice.
- The list heading's two lines don't overlap at any width.
- Home "New Gears" heading and the contact page title are spaced, not overlapping.
