# Hero banners: the outlined model name no longer sits under the product photo

## Problem
The owner (2026-12-07) reported banner text covered by images. In the hero banners, the large outlined model name
("M997", "H894") was decoration placed behind the product. After the 6 December rebuild the product photo frame grew
wider, so the photo covered the name. This happened on:
- the home hero slider;
- the gaming featured-product header;
- the office product header;
- the phone hero.

## Change
The model name now has its own column between the copy and the photo, so no photo can cover it.
- `HeroSection`: columns are copy 520px, name 112px, photo, thumbnails 150px.
- `FeaturedHero`: copy 600px, name 112px, photo, thumbnails 150px.
- `OfficeSpecHero`: copy 600px, name 104px, photo, thumbnails 190px.
- `MobileProductHero`: name 44px, photo, thumbnails 24%.

The name is rotated upright and clipped to its column. The copy columns are a little narrower, so descriptions wrap one
line earlier.

## Found in the same visual check
- **Home Gaming/Office panels (`CategorySplitSection`):** the copy column didn't stretch to the panel's height, so the
  rule, text and Browse link sat right under the title instead of lower down, as designed. The column is now `h-full`.
- **Home "New Gears" (`FeaturedProductsSection`):** the neighbouring slides peeking in at the sides showed half-cut
  text. Only the centred slide shows its copy now; the neighbours show just their photo.
- **Not changed:**
  - The faint ghost words behind category cards and tiles ("KEYBOARDS", "GAMEPADS") are a watermark under the photos
    by design.
  - **Content (CMS):** Gaming page "The Latest", first item: the name says NUBULA K769OFL-M but the photo is the M997
    mouse.

## Verify
- `npx tsc --noEmit`.
- Home hero (every slide), `/gaming/mice/prism-pro-m997/`, an office product with a featured header, and the home page
  on a phone: the outlined model name shows in full next to the photo, never behind it.
