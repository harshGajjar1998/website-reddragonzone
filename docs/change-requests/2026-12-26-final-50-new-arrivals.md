# Client "Final 50" list: New Arrivals lead every product list

## Why
The client sent `Redragon_Final_50_Products.xlsx` (113 models ranked within each category). They asked for these products to be tagged New Arrivals and to head every product list in that order.

## Approach
- CMS data (staging):
  - The 75 models that match staging belong to 64 products. The 49 that didn't already have the tag were tagged New Arrivals with `products:tag`.
  - Product `sort_order` is set to 1–64 in the client's order (series → category → rank; a version takes its product's place). Every other product moves to 100+ in its old order.
  - The 15 products already tagged New Arrivals keep the tag, as the owner asked.
  - Backup: `database/before-final50-20261226-181457.sqlite`.
- Website: `LIST_ORDER` in `src/lib/cms/index.ts` is now New Arrivals, then Featured. Before, Featured products came first, so 12 Featured products outside the client's list would have sat above it. Within each group the CMS order (the client's rank) stays.

## Not on staging (client to send)
About 33 models aren't on staging, and almost none are on redragonzone either, for example K80, K552RGB-2, K511, K671UV, H264W, H541W, BK-8110, BM-4262…4325 and WS-7883. K768-WL WG is on redragonzone (item 1295) but not yet on staging.
Five ranked products are drafts waiting for specs: K774-WL, K784-WL, M807-ULT, M732-WL, M921-WL.

## Verify
On a category page, for example /gaming/keyboards/, the first cards follow the client's rank (K686RGB-M, K673WB-RGB-M, K786-WL, K710W-WL…). Drafts aren't shown.

## Follow-up: version cards stay with their product
On staging, version cards (for example Thale G833 on the G902 page, or Zeus Ultra H510-ULT) fell to the bottom group, because version cards carry no tags. `listingFor()` now sorts products first and then adds each product's version cards right behind it.
