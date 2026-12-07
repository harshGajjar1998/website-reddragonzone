# Spec filters and version panels from the CMS spec masters (2026-12-05)

## Problem
The CMS now keeps product specs as standard values (CMS change request `2026-12-05-spec-masters-steps-3b-4-5.md`).

Category filters were free text, matched against each product's name and spec text, so results depended on wording. A version of a product couldn't show its own specs.

## Approach
- **Product Details panel, In the Box, Compare and colour names:** no change here. The CMS API fills the same fields from the standard values.
- **Filters:**
  - `src/lib/cms/index.ts` (`category`): a category with `spec_filters` from the CMS filters by those groups. Options are named "Title: value" so they stay unique across groups.
  - A written filter with the same title still sets the group's design settings (columns, collapsed).
  - A category without spec filters keeps its written filters.
  - `listingFor`: a product matches an option that is in its `facets`, as well as by its tags and text as before.
  - `src/components/gaming/CategoryListing.tsx` (`optionLabel`): shows "2.4 GHz" for the option "Connection: 2.4 GHz". The layout is unchanged.
- **Versions:**
  - `src/lib/cms/index.ts`: a version with its own specs gets `specs`.
  - `src/components/gaming/ProductOverview.tsx` (`withVersion`): the panel shows them while that version is picked.
- **Types:** `src/lib/cms/api.ts` (`spec_filters`, `facets`, module `spec_dimensions`/`spec_groups`) and `src/data/gaming.ts` (`facets`, `ProductModule.specs`).

## How to verify
- `npx tsc --noEmit` (passes).
- On staging, after the CMS run and the rebuild:
  - a category page (e.g. `/gaming/mice/`) lists Sensor, Max DPI, Connection, Weight… filters with plain option names, and ticking one narrows the list
  - a product page panel shows "Connection: Wired, 2.4 GHz, Bluetooth"-style lines
