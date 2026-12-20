# Support category cards: name at the bottom

**Problem:** on the Support page the category name sat on top of the big grey background word. On phones that word also lost
every "s" ("HEAD ET"), because a pattern meant to match spaces matched the letter s.

**Approach:** the name sits at the bottom of the card and the background word moved up (desktop 77 → 40px, two-line 53 → 8px).
On phones the order is now background word, photo, name.

"Content Creation" is on one line, like the other cards, here and on the Gaming page (`CategorySlider.tsx`). The CMS two-line label
no longer affects the Support cards.

**File:** `src/components/pages/SupportCenter.tsx` (`Tile`, `MobileTile`).

**How to check:** `/support/`, the category cards below the banner, on desktop and phone.
