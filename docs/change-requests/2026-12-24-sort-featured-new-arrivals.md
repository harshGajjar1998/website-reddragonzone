# Category listing sort: Featured and New Arrivals (24 Dec 2026)

## Why
The owner asked for "Featured" and "New Arrivals" in the listing's sort list (it had "Feature", "Name A–Z", "Name Z–A").

## Approach
- `src/components/gaming/CategoryListing.tsx` (used by Gaming and Office category pages):
  - `Sort` gains `"new"`; the options are **Featured**, **New Arrivals**, Name A–Z, Name Z–A, in both the phone and the
    tablet/desktop toolbars.
  - **Featured** (default, unchanged order from `listingFor`): products tagged Featured first, then New Arrivals, then the rest.
  - **New Arrivals**: products tagged New Arrivals first, then the rest in the list's own order (stable sort).
  - The phone sort box is 120 px wide (was 103 px), with slightly less padding, so "New Arrivals" isn't cut off.
- The tags come from the CMS (Catalogue → Tags), so the two sorts give the same order while every tagged product carries
  both tags, as with the client's 22 Dec list. Products have no release date, so New Arrivals can't be ordered by date.

## Verify
`npx tsc --noEmit -p .` and eslint pass. Local dev server against the staging CMS, `/office/mice/` and `/gaming/keyboards/` at
1440, 1024, 390 and 360: all four options show, New Arrivals and Featured put the tagged products first, A–Z sorts by name,
"New Arrivals" fits the closed box, nothing overlaps and nothing scrolls sideways.
