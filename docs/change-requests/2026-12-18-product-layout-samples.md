# Temporary samples: product page layout by photos available (2026-12-18)

## Problem (owner request)
- Keep the look of the live M997-ULT page, but let the hero's small photos scroll, and open a full-screen viewer with
  sideways scrolling on click.
- Office products: the "R" logo on white instead of the dragon on grey.
- Products have very different photo sets, so show one sample per case. Lifestyle photos must never be cropped.

## Approach
- `public/samples/product-layouts/`: an index and 14 static pages (8 Gaming, 6 Office) with real products. All paths are
  relative, so `index.html` opens by double-click. Pages are `noindex` and not linked from the site.
- **Office hero:** the same artwork as the live BM-4186G page: pixel-pattern panel, faint Office logo, outlined model name
  along the bottom, Office header and footer.
- **Hero:** main cut-out with a horizontal row of photo blocks under it, 3 at a time (scroll or arrows). Any photo opens the viewer (swipe, arrow
  buttons, arrow keys, thumbnails, Esc).
- **Photo blocks:** 88 px square (80 px on phones).
- **Right-hand panels** (full height, as on the live product pages; full width on phones): Product Details (specs, box contents),
  Manuals & Software (the product's files in the CMS), Where to Buy (CMS stores by country). Empty sections are left out.
- **Description:** the CMS text, or the tagline plus the product's main specs when there is none.
- **Below the hero:** wide banner, row, wide banner, row… Lifestyle photos go two to a row, feature photos three. Each box
  takes its photo's own shape, so nothing is cropped. With fewer than 3 real photos, product tiles fill the rows; with no
  photos at all the section is left out.
- **Versions and colours (added 2026-12-19):** the CMS versions show as buttons, or a drop-down above four, as on the live
  pages. Picking a version or colour changes the name, photos, small photos, colour and the photos below. A version with
  its own page opens that page. Samples: K734BWG, K551, M933-ULT (5 versions), BM-4091 V (Office), H350 (2 colours).
  Description, specs and Compare stay those of the main product.
- Duplicate files are dropped. Product photos under 1000 px are used only for a version that has nothing larger (trimmed, shown at most at twice their size).
- Text, colours and specs come from a copy of the staging CMS. Header and footer are copied from the M997 sample.
- **End of every page:** Compare (this product and three similar ones from the CMS), New Gears, Press Contact, See What We
  Create, footer. Office pages use the Office version of Press Contact ("Office Peripherals"), as the live Office pages do.
- **Phone:** name, photo, photo row, details, outlined model name (the mobile design's order). Lifestyle photos stack full
  width, uncropped; the compare table scrolls sideways with its first column fixed.
- Impedance values include the last seven corrections (2026-12-19).
- The sign-up form, header search and phone menu don't work in the samples.
- Checked in Chrome on 2026-12-18 (before versions were added) at 360, 390, 430, 768, 1024, 1100, 1280 and 1440 px. The copied Press Contact section and footer ran off
  the side at about 1024 px; fixed in the samples only, so check the same on the live site when building this.

## Verify
- Open `public/samples/product-layouts/index.html`, then each page at desktop and phone width.
- Use the New Gears arrows/dots, the video row, the compare table and the phone footer lists.
- Scroll the hero strip, open a photo, and go through the viewer with swipe, arrows and Esc.

- Switch versions on K734BWG and M933-ULT, and the colour on H350.

## Status
- On staging since 2026-12-19: https://deepskyblue-alligator-608845.hostingersite.com/samples/product-layouts/ (copied over SSH,
  not part of a deploy; a full re-upload of the site would remove it until it is committed).
- Versions and colours checked in Chrome on 2026-12-19 at 360, 390, 768, 1024, 1280 and 1440 px.
- Design approved by the owner on 2026-12-19; now being built into the real pages
  (`2026-12-19-product-page-layout.md`). Before that, a first build of this layout was made on 2026-12-19 and taken out at
  the owner's request. It is kept in `../redragon-backups/2026-12-19-before-new-product-pages/`.

## Remove
- Delete `public/samples/product-layouts/` once the layout is approved and built into the product template.
