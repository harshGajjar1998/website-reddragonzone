# Colour galleries on the product page (2026-12-04)

## Problem
Picking a colour swapped only the first gallery photo. The old site shows up to 4 photos for each colour, and the CMS now stores them ("More photos in this colour", CMS change request `2026-12-03-colour-photos-from-old-site.md`).

## Approach
- `src/lib/cms/index.ts`: each colour carries its photo plus its other photos (`gallery`), in the product gallery's slot size.
- `src/components/gaming/ProductOverview.tsx` (`withColour`): picking a colour shows its photos in the first cells, then the rest of the gallery, without repeating a photo. The gallery keeps its number of cells, unless the colour has more photos than that. A colour without photos leaves the gallery as it is. The same applies to switcher versions' colours.
- `src/data/gaming.ts`: a `ProductColour` type. `src/lib/cms/api.ts`: the CMS field.
- The layout doesn't change, only which photos fill the cells.

## How to verify
- `npx tsc --noEmit` (passes).
- On staging, open a product with several colours (e.g. `/gaming/keyboards/k518-rgb/`), pick each colour, and check that its photos come first in the gallery and on the phone carousel.
