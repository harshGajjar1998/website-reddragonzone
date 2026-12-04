# Figma "Problem Screen in website" fixes

## Problem
The designer added a Figma page, "Problem Screen in website" (`3360:2012`). It puts screenshots of the live site next
to the design, section by section. Three sections have written notes; the other six only show the differences.

## Changes
- **Margins on wide screens** (notes on Home and the Gaming landing page):
  - Desktop is a fixed 1440px design. It shrank to fit narrower windows but never grew, so on 1536–1920px screens it
    sat in the middle with wider side margins than the design's 120px.
  - It now scales up to 1920px (zoom 4/3), and stays centred above that.
  - `src/app/layout.tsx` sets `--desktop-zoom` and `--page-bleed`. `--page-bleed` replaces
    `min(0px, calc(720px - 50vw))` in 4 full-width backdrops (home hero and split, gaming featured hero, key features
    row), so they still reach the window edge above 1920px.
- **Gaming featured product cards** (note: "animation and details"):
  - At rest a card is now the Figma card: render, title, label, description and arrow all shown.
  - The Lily effect hid the description and shifted the render until hover. Hover now zooms the render a little,
    and keeps the shadow and arrow turn.
  - Files: `globals.css` (`.lily-art`), `FeaturedProductsGrid.tsx`.
- **Gaming categories:** already 2 × 720px edge to edge. The margins came from the 1440px cap, which the scaling
  fixes.
- **Listing cards** (Keyboard page note; Mice page): `ProductCard.tsx`.
  - "Compare" with its tick replaces the keyword label in the top-right corner.
  - A crimson parcel-box icon replaces the thumbs-up beside the tagline.
- **Compare bar** (new "Razer-inspired" design): `CompareBar.tsx`.
  - 4px red cap, "Ready to compare / 2 of 3 selected", 224×64 product tiles with a ×, an "Optional third" slot, and
    "Compare 2 products".
- **Compare page:** `CompareView.tsx`.
  - No pink "differs" highlight and no "Where to buy" row. This settles D6.
- **Add a product popup:** `AddProductModal.tsx`.
  - No category tabs. Suggestions follow the category already picked; a search looks through all products.
- **Product page:** `ProductOverview.tsx`, `ProductPointers.tsx`.
  - On desktop, the "Where to Buy" button and the "Drivers & manuals / Need help?" links under the list are gone.
    "Where to Buy" is the list's last item, now in title case. Phones keep the button.

## Not changed
- **Special page** (section 13): the hero becomes a product-detail layout, and the features section gets two large
  lifestyle photos. This is a larger redesign with new CMS image slots, so it needs the owner's go-ahead.
- **Keyboard product page** (section 14): the design shows 6 photos and Key Features. The live K681MG-RGB-PRO has 1
  photo and no key features, so this is content for the client team.
- **Dragon watermark** on gaming listing cards: the note says it shows only on the special page, but the design still
  shows it on a keyboard card on hover. It is kept until the designer confirms.
- **Footer text** ("© 2026 REDRAGON ARCHITECTS…") and links are CMS content.

## Verify
- `npx tsc --noEmit`.
- At 1536px and 1920px wide, Home and Gaming content starts at the design's proportional margin (120px at 1440).
  At 2560px it is centred, and the hero panels still reach the edge.
- Gaming featured cards show their description without hover.
- On a keyboard listing, the cards show "Compare" top right. Ticking 2 shows the new bar, and the compare page has no
  pink rows and no "Where to buy" row.
