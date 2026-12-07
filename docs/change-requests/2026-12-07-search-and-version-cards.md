# Working search, and every version listed as a product

## Problem
The owner re-tested the 2026-12-07 test report on staging:
- **Search didn't work.**
  - Pressing Enter, a suggestion or "Search For …" opened `/search`, which didn't exist (404).
  - The panel's products were a fixed CMS list that never changed as you typed.
- **The products were still missing:** CA-606/607/608, GB-110 … GB-126 and BS-8772BK/CB/GC/GW.
  - The old site lists every version as a product of its own: 1,078 listings for 671 products.
  - Here, the versions were reachable only from their product page's drop-down. Category pages and search never
    showed them.

## Changes
- **`data/gaming.ts`:**
  - `versionCards(product)` makes a card for each version without a page of its own, using the version's name,
    model and photos. Only versions with their own name, photos or colours count; about 380 cards.
  - `currentVersion(product)` is the version that is the page itself. It's shared with the product page, and now
    also matches the version's full name (BS-8772RP(8772+2509)).
  - `productHref()` adds `?v=<version>` for a version card.
  - `CatalogueProduct.versions` lists those versions for search.
- **`lib/cms/index.ts`:**
  - `listingFor()` lists each product followed by its version cards.
  - `slimCatalogue()` adds `versions` to `/catalogue.json`.
- **`ProductOverview`:** opening a product page with `?v=` shows that version (its name, photos and colours).
- **`CategoryListing`:** card keys use the link, because versions share their product's slug.
- **`lib/search.ts`** (new): `searchCatalogue()` matches every typed word against name, model, series, tagline,
  category and tags, ignoring case, spaces and dashes. Exact model matches come first.
- **`SearchOverlay`:** the results show in the search panel itself; there is no separate results page (owner,
  2026-12-07).
  - Typing filters the suggestions and pages, and lists every matching product and version: 24 at a time, with
    "Show more results".
  - The list scrolls inside the panel, with a count ("12 products for “gb”") or a message when nothing matches.
  - A suggestion fills the search box. Enter just closes the phone keyboard. The "Search For …" link (to a
    `/search` page that didn't exist) is removed.
  - With nothing typed, the panel shows the CMS's featured products as before.
  - While typing, only sections with results show (owner, 2026-12-07). Products alone, pages alone, or both. When
    nothing matches, a single "No results for …" line replaces the sections. On desktop the remaining section takes
    the full width.

## Verify
- `npx tsc --noEmit`.
- `/gaming/pc-components/`: CA-606B-2F, CA-607B … CA-608B-4F are listed as cards. A card opens CA-616B's page on
  that version.
- `/gaming/laptop-accessories/`: GB-110 … GB-126. `/office/combo/`: BS-8772BK, CB, GC and GW.
- Search panel: typing "ca-607" or "gb 110" lists them in the panel. "keyboard" shows a count, a scrolling list and
  "Show more results".
