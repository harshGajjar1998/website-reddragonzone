# Product pages: new layout (2026-12-19)

## Why
The owner approved the layout in `public/samples/product-layouts/`: show every lifestyle photo and cut-out, whole,
with Compare, New Gears, Press Contact, See What We Create and the footer at the end. The samples left the version
switch out; the real pages keep it, and the showcase pages (which had none on desktop) now have it too.

## What changed
- `components/product/ProductHero.tsx` (was `gaming/ProductOverview.tsx`): one hero for every product, Gaming and
  Office, and for launch landing pages. Keeps the version switch (buttons, drop-down above 4), `?v=` links and colours.
  Picking a version or colour changes the photos. Replaces `FeaturedHero`, `OfficeSpecHero` and `ProductActions` (removed).
- `ProductThumbs.tsx`: the sideways row of small photos with arrows. `ProductLightbox.tsx`: small photos instead of dots.
- `ProductStory.tsx`: lifestyle, feature and banner photos in their own shape, never cropped. With fewer than three,
  product cut-outs fill the rows. Hidden when there is nothing to show.
- `ProductCompare.tsx` + `data/productFacts.ts`: this product beside up to three similar ones, from the CMS specs.
  `productDescription()` writes the description from the tagline and main specs when the CMS has none.
- `ProductPageEnd.tsx`: Compare, New Gears, Press Contact (Office pages: the Office sign-up), See What We Create.
- `ProductPointers.tsx`: Product Details, Manuals & Software, and a Where to Buy button; each opens the side panel.
- Press Contact, the Office sign-up and the footer were too wide between 1024 and 1440 px on every page; they now fit.
- `ProductChoice.tsx`: the picked version and colour, shared by the hero and the photos below, so both change together.
- `ProductStory.tsx` shows the picked version's or colour's own photos.
- Data: `story_photos` from the CMS (`lib/cms`, `GamingProduct.story`). CMS side: reddragon-cms
  `docs/change-requests/2026-12-19-product-story-photos.md`.

## How to verify
`npx tsc --noEmit`, then check on a phone and at 1024, 1280 and 1440 px:
- a product with versions (K734BWG-RGB-PRO) and one with over 4 versions: switching changes name and photos;
- a product with several colours; an Office product; a showcase product of each range; a launch landing page;
- the side panels, the photo viewer, and that nothing scrolls sideways.
