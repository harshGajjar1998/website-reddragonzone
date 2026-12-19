# Where to Buy: countries of redragonzone.com

## Problem
The country list was a placeholder (22 countries, most without stores), the product page's panel didn't offer countries added
in the CMS, and shops without a map position opened directions to 0,0.

## What changed
- `src/data/pages.ts`: `storeCountries` is redragonzone.com's list of 23. `countriesWith()` adds any other country with stores
  in the CMS, for both the Where to Buy page and the product page's panel. `directionsHref()` uses the address when a shop has no map position.
- `src/lib/cms/index.ts`, `StoreFinder.tsx`, `ProductPanel.tsx`: the map position is optional; such shops show no distance.

## How to check
Where to Buy: choose Pakistan (online) and Indonesia (Nearby: 22 shops, map and directions open the right address). The same on a
product page under Where to Buy. CMS side: `reddragon-cms/docs/change-requests/2026-12-20-faqs-and-stores.md`.
