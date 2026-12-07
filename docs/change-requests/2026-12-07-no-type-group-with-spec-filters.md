# No "Type" filter group when a category has spec filters (2026-12-07)

## Problem
Category pages built a "Type" group from the old site's tags that no filter option names. Spec filter options are written as "Connection: Wired", so a tag like "Wired" never matched them. As a result, Type repeated the spec filters:
- Keyboards: Wired, Bluetooth, 2.4GHz, Tri-Mode, Mechanical, 75%, Hot-swappable.
- Content creation: Webcams and Microphones next to "Product type".

The CMS has already turned those tags into filter values (`specs:standardise --tags`, CMS change request `2026-12-07-category-filters-from-tags.md`).

## Approach
`listingFor` (`src/lib/cms/index.ts`) builds the Type group only for categories without spec filters, that is, categories whose options are not "Title: option". Categories with written filters keep it.

## Files
- `src/lib/cms/index.ts`

## How to verify
- Run `npx tsc --noEmit`.
- After the deploy:
  - `/gaming/keyboards/` starts with Switch type (no Type group).
  - `/gaming/content-creation/` starts with Product type.
