# Gaming category cards: name at the bottom

**Problem:** on the Gaming page the category name sat on top of the big grey background word, so both were hard to read.

**Approach:** the name and Browse link moved to the bottom of the card, and the background word up a little
(desktop 56 → 16px, phone 6 → -8px), so two-line names ("Content Creation", "Laptop Accessories") stay clear too.

**File:** `src/components/gaming/CategorySlider.tsx` (`CategoryTile`, `MobileTile`).

**How to check:** `/gaming/`, all three pages of the category slider, on desktop and phone.
