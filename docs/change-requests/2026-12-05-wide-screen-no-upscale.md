# Wide screens: content stops growing at 1440px

## Problem
On 4 December the desktop design was set to grow with the window up to 1920px (zoom up to 4/3). The owner
(2026-12-05) says this doesn't look good: the content should reach its maximum size as early as possible and then
stop growing.

## Changes
- `src/app/layout.tsx`: the desktop zoom is now `min(1, width / 1440)`. The design shrinks between 1024px and
  1440px, and above 1440px it stays at its 1440px size, centred.
- Full-width backdrops still reach the window edge through `--page-bleed`, which already handles any zoom.
- Comment in `globals.css` updated.

## Verify
- `npx tsc --noEmit`.
- On a 1920px screen, text and images are the same size as on a 1440px screen, with wider side margins; banners
  and dark bands still run edge to edge.
