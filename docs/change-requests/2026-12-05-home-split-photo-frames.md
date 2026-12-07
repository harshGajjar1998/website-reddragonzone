# Home Gaming / Office panels: photos in frames

## Problem
The owner (2026-12-05, `UI-Errors/6.png`) found that the Office photo on the home page runs past the right edge,
which cuts its USB receiver in half. The panels were placed from Figma with oversized photos: 554px and 608px squares
starting about 320–390px into each 720px panel. The panel edges cropped the rest, including the receivers that both
product photos contain. Phones had the same problem: a 341px photo started 153–195px into a 390px screen.

## Changes
`src/components/home/CategorySplitSection.tsx`:
- **Desktop:** each photo is fitted with `object-contain` into a frame to the right of its copy column, 24px clear of
  the divider and the panel edge, and centred on the panel's height.
  - Gaming: x 352, 344×344.
  - Office: x 336, 360×360.
- **Phones:** both photos are fitted into a 178×178 frame right of the copy column, 8px from the screen edge.
- The whole product (mouse and receiver) now always shows, including any new photo an editor uploads. The mouse is
  shown smaller than before, because the receiver has to fit too.

## Verify
- `npx tsc --noEmit`.
- Home page at 1024, 1440 and 1920px, and on a phone: both mice and their receivers sit fully inside their panels.
