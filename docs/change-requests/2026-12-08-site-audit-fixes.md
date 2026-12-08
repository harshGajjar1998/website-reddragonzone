# Site audit (2026-12-08): links, 404s and layout at every screen size

## How the audit was run (owner approved)
- **Links:** a crawler read all 698 staging pages (the sitemap, plus home, support, search, compare, blog and a test
  404). It checked every internal link, image, script, stylesheet and CMS file: **29,661 targets**.
- **Layout:** headless Chrome opened 23 pages, one per page type, at 7 widths: 360, 390, 768, 1024, 1280, 1440 and
  1920 (161 page loads). It checked for:
  - sideways scrolling and elements running off screen;
  - text overlapping other text, and text cut off;
  - broken images and images shown at zero size;
  - console errors and failed requests.
- **Visual check:** every flagged spot was screenshotted. The home page was also checked frame by frame at 390, 768
  and 1024.

## Results
- **Links:** no broken links, images or files. The only 404 is the deliberate test address, and it shows the
  site's own 404 page.
- **No issues:** compare, support, the Finder, about, contact, where to buy, blog, blog post, press, privacy, find
  your gear, the K552-KR, H231W-RGB and G832 product pages, and the Mice and Combo category pages. These had no
  sideways scroll, overlap, cut-off text, broken images or JS errors at any width.

## Fixed

| Problem | Where | Fix |
|---|---|---|
| Product photos missing on the "Choose Your Gears" cards (phones and tablets) | Home | `CategoryCard` mobile photo column used `w-[44%]`. Inside the grid's auto column that resolves to 0 px. It's now `clamp(120px, 40vw, 180px)`. |
| Pagination ran off the screen (sideways scroll at 1024–1440) | Keyboards (27 pages) | `CategoryListing` `Pagination`: on desktop, all pages are listed only up to 9. Beyond that, the first, last and two either side of the current page, with "…". |
| Section heading lines touching, with the subtitle pulled 2 px up into the title | Gaming and Office: Category, The Latest, Featured Products | `CenteredHeading`: title line height 1.2, subtitle 8 px (mobile) / 12 px (desktop) below |
| "New Gears / Featured Products" cramped on phones | Home | `FeaturedProductsSection` mobile heading: line height 1.2, 8 px gap |
| New Gears card cut off its description and Browse button on tablets | Home at 768 | The mobile slide's photo is now a fixed 250 px high (its phone size) instead of growing with the width inside the fixed 560 px card |
| "Designed for Gamers / Built for Performance" lines set too tight | Showcase product pages (M997-ULT, BM-4186G) | `FeaturedShowcase` and `OfficeShowcase` title line height 1.15–1.25 (was 0.95–1) |

## Checked and not a problem
- The video card title next to "Watch video" was flagged as an overlap. It's a two-line clamp with an ellipsis, and it
  displays correctly.
- The Gaming category slider was briefly empty in one screenshot. That was mid-animation; the cards show correctly
  after the slide-in.
- At 1024 the desktop layout scales down without sideways scrolling.

## Verify
- `npx tsc --noEmit` passes.
- After deploy:
  - Home on a phone: the four category cards show their product photos.
  - `/gaming/keyboards/` at 1280: pagination reads ‹ 1 2 3 … 27 › with no sideways scroll.
  - Gaming page headings have a clear gap between title and subtitle.
  - Home at 768: the New Gears card shows its text and Browse button.
  - Re-run the audit for a clean report: `python scripts/audit/crawl.py` (links) and `node scripts/audit/layout.mjs`
    (layout). `layout.mjs` needs `playwright-core` installed next to it and the Playwright Chromium in
    `%LOCALAPPDATA%/ms-playwright`. Run it with `MSYS_NO_PATHCONV=1` in Git Bash. Both write their report as JSON in
    the current folder.
