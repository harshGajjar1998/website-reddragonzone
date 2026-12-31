# Category listings: equal cards, banner instead of the 2 large cards

## Problem
Page 1 of every category listing showed 2 large cards above the chosen number of small ones, so "Show 12" showed 14. The client read this as broken pagination (issue list, 31 Dec 2026, row 1).

## Approach (owner's decision, 31 Dec 2026)
- `src/components/gaming/CategoryListing.tsx`: no large cards. Every page holds exactly the chosen number of equal cards (12, 24 or 36), and pages are `ceil(products / N)`.
- The category's optional "Banner above the products" (CMS: Categories → Banner above the products, `listing_banner`) is what the top of page 1 shows instead, as on Gaming keyboards. Categories without one start straight with the cards.
- Gaming and Office listings both use this component, and mobile already showed equal cards.

## Verify
- `/gaming/keyboards/` at 1440, 1024 and 390 px: banner, then rows of equal cards, with no sideways scroll.
- 205 mice at 12 per page make 18 pages, each product exactly once (test case TC-01 and TC-02 in the client issue workbook).
