# Pending tasks – Redragon website + CMS

Updated 2026-12-07. Hosting: staging on Hostinger; production will be AWS Singapore (no China server).
Design source: Figma "Red Dragonzone V1" (`CJElvK5XeCWL1a7hc9QnOZ`), section "Change to be made in design"
(`3223:4652`), last read 2026-11-26 (newest node 3367). The Figma MCP Starter limit is used up; read the local copy
`Figma/Red Dragonzone V1.fig/` instead (how: memory note `redragon-figma`).

## Next
- [ ] **Production (AWS), before the old site goes offline:**
  - Copy the manuals and drivers: `import:live-site … --only=firmware --files=all` (~9.3 GB; it resumes if the host
    stops it).
  - Publish the firmware entries (the import saves drafts).
  - Fix Google Drive links: the copy saves Drive's preview page. Check `media.mime = 'text/html'` under `downloads/`
    (see the CMS change request `2026-11-27-firmware-copy-resume.md`).
  - Run `products:name-colours` and `products:tag-filters`.
  - Needs `deploy/aws` first (see Hosting).
- [ ] **Send the client `docs/client-requests/2026-12-07-client-requirements.md` + `…-product-content-gaps.csv`**
  (website c95c468). It replaces the two workbooks below. Waiting on: Q1–Q12 answers; HD photos (645 of 671 products
  low-res, 62 main photos); 452 descriptions, 230 In the box lists, 170 manuals, 10 mouse-pad specs, 8 taglines.
  When they arrive: load into the CMS, then rebuild staging.
- [ ] Held by the owner: the P407-S draft (unsaved), and thin content for H389/H371/S113-KN-DE (Q7).
- [x] **Test bugs report (2026-12-07)**, all on staging: drop-down for 5+ versions (31 products, 161 versions),
  own colours only (327 products), search links, footer/menu 404s, 8 social networks, Privacy Policy page (needs
  client legal review), 9 products added. Website e26e460 + a722844; CMS 5a7d8b3 + 9cdf423.
- [x] **Search + version cards (2026-12-07, website 709380e):** search results show in the search panel as you
  type (all products and versions); the 395 versions without a page of their own are listed as cards that open their
  product on that version (`?v=`). Owner: test search on staging.
- [ ] Q6 Manuals & Software link: Support page now; the test report asked for the old site's software page.
- [x] **Details from Redragon's other sites (2026-12-07):** 159 descriptions (redragonshop.com 89, redragon.com 21,
  old-site feature points 49), 7 In the box lists, 6 manuals. Filled only empty fields; backup
  `database/before-details-*.sqlite`. Deployed.
- [ ] ~~Send the client~~ (superseded, kept for reference) both workbooks (`reddragon-cms/docs/testing/`): `Redragon-Product-Test-Results.xlsx` (run 3:
  611 of 665 pass) and `Redragon-HD-Photo-Request.xlsx`. Ask for:
  - how to show the 28 products with 5+ versions (Versions Decision sheet);
  - HD photos: 54 products are low-res, and only 54 of 597 versions have HD;
  - content for 23 products with empty fields, and photos for the 10 new-only products;
  - details for 4 versions;
  - size and type for the 30 mouse pads (the old site had only model numbers);
  - wired or wireless for 10 combos;
  - a driver file for VENOM K753-RGB-M (now an online web driver on 30112cz.redragonzone.com, an old-site server);
  - whether the 3D CAD "drivers" for GW911 and GM96 (`.stp`) should stay;
  - the 2 empty drafts: delete or fill;
  - HD colour photos: on 2026-12-03, 814 of 822 colours got the old site's photo (mostly 432–482 px; CMS 06bdb3f,
    `import:live-site … --only=colours`). 8 colours have no photo on the old site.
    On 2026-12-04 the colours got their other photos too ("More photos in this colour"): 625 products, 2,920 photos,
    also small (CMS 83eb16c, website 3d9ad4d). HD versions should replace all 4 photos per colour.
- [x] The old site had 6 products not yet in the CMS: imported 2026-12-07 (fresh export `reddragon-live-export-2026-12-03`, 658 products).
- [x] Category filters from the spec templates, filled from the old sub-category tags (2026-12-07, CMS 9c8db32 + 9630ffa; `specs:standardise --tags`: 545 products, 818 values; backup `database/before-tag-filters-2026-12-07.sqlite`). Empty options are hidden.
- [x] Data checks + Logitech-style filters (2026-12-07, CMS c390b8e + da0f1a9, staging): Catalogue → Data checks; Features group, switch feel, platform, microphone, pad size/surface; `catalogue:check --fix` filled 237 products (backup `~/backups/cms-20261207-1717-before-filters.sqlite`).
  - [x] No "Type" group of old tags on categories with spec filters; it repeated Wired, Tri-Mode, 75%, Webcams… (2026-12-08, `src/lib/cms/index.ts`).
  - [x] Converter slips fixed (2026-12-08, CMS 24940ec): "Numpad" keyboards ("Layout: 10 keys"), "5.75 inches" → 75%, radiator 120 → 240/360, polling 125 → 1000, bt5.0; new check: layout from the name/tagline (35 keyboards). Backup `~/backups/cms-20261207-2025-before-layout-fixes.sqlite`.
  - [ ] Owner: PULSAR GM303 is a streaming microphone filed under Speakers ("5.1 speakers"); move it to Content creation? (its web address changes)
  - [ ] Editors: 360 "Filter value missing" (headset style, pad surface, switch feel…), 674 colour suggestions, 9 layout/key mismatches, 15 impossible values on Catalogue → Data checks.
- [ ] Set `META_OEMBED_TOKEN` on the CMS server for Instagram covers (optional).

Not to commit: `Figma/`, `UI-Errors/`, `docs/change-requests/2026-11-24-figma-design-update.md` (another session's).

## Done (2026-11-26 → 28)
- **Version switch (D8 a):** built and deployed. 144 products have versions; 833 photos were copied, most at the old
  482 x 320 size.
- **Pagination:** keeps your place (no jump to the top).
- **Page tops:** breadcrumbs are smaller, and long product titles step down in size, so neither runs into the hero
  image (website c9ce2dc).
- **Product test:** run 3 shows nothing loading from the old site (T10 = 0).
- **Staging data:**
  - 542 colours named;
  - version labels fixed, and 43 empty galleries filled with small photos;
  - manuals and drivers: 1,249 copied, published and checked, with the Drive files replaced by the real zips;
  - 480 products got filter tags from their specs, and 14 a product type. Products with nothing to filter on went
    from 62 to 40.
- **CMS commits:** 193919c, 559ddab, 31e2425, 8685a64.

## Done (2026-11-25 → 26)
- All 662 CMS products and 15 categories are on the site. Category filters work for imported products: text matching,
  a "Type" group, and options with no products are hidden.
- Category pages: 12 products per page, no gap above the pagination, "Filters" heading.
- Builds fetch the CMS bundle once. The catalogue loads on demand (`/catalogue.json`), so product pages went from
  ~3.9 MB to ~165 KB.
- Deploys upload only changed files (sha1 list on the server). A deploy with nothing changed takes 34 s. Code changes
  still re-send all page files (124 MB, ~30 min).
- CMS: products open in the visual editor, one section at a time. Deployed to Hostinger.
- Colour swatches switch the gallery's first photo when the colour has a "Photo in this colour". Field added in
  the CMS and deployed.
- Product page: Specifications, Materials & Sustainability and In the Box merged into one "Product Details" panel.
- CMS ease of use (UX audit `reddragon-cms/docs/ux/`): U3 help text, limits explained, "Request a change",
  "Edit this page" from the site; U4 honest save labels, readable errors, character counters; U5 accessibility,
  History everywhere, auto-redirects, "Used on", crop preview, alt text, build status; U6 fast product list, CMS
  search, phone layout, Duplicate; browser-check fixes; U7.1 Website map in the sidebar; U7.2 Save draft → Publish
  everywhere (drafts table, Discard, preview shows drafts); U7.4 phone and email in the footer and on Contact Us.
  Change requests: `reddragon-cms/docs/change-requests/2026-11-25-*` and `2026-11-26-*`.
- Figma section reviewed. Already built before: Where to buy, Support states, product side panels, Support FAQ,
  Press & Awards, Contact message field, form messages.

## Decisions
- D1 Compare: **concept C** (owner, 2026-11-26). Built, not committed.
- D2 Social wall: **"Community gallery"** grid + **dark immersive** opened post (owner, 2026-11-26). Build now with
  9:16 cards sized by us (adjust when the designer's frames arrive). Shown on Home, Gaming and Office landing pages,
  and placeable by editors as a CMS section. Until D4: thumbnails/video self-hosted, platform link opens in a new tab.
- D3 Quiz: the owner is adding it to the menu in Figma and will send the screen. Waiting.
- D4 Audience: mainland China or global? This decides whether social posts can embed Instagram/TikTok/YouTube,
  and whether the "no blocked services" rule still applies.
- D6 Compare: keep the pink "differs" rows and the "Where to buy" row? They aren't in concept C.
- Older, from the 13 Nov audit (`2026-11-13-figma-design-alignment.md`), still open: D1 mobile footer style,
  D2 mobile newsletter block, D3 Support mobile category list, D4 Gaming Keyboards mobile hero, D5 product-page
  "Where to Buy" button (also blocks item 7, the Office special page overlap), D7 second contact form design.

## Front-end website
- [x] F1 Compare "Remove" control with the 14 px cross 
- [x] F2 Compare redesign, concept C 
- [x] Product cards: fixed image slot 
- [ ] F3 Find-your-gear quiz (new page), after D3: 4 question screens + results ("YOUR GEAR. FOUND.", 3 cards with
  "Why this suits you", Start again). Add loading, no-match and mobile layouts (not in Figma).
- [x] F4 Social wall built : `src/components/social/*`, `src/data/social.ts`, `src/lib/cms/{index,api}.ts`,
  `src/app/{page,gaming/page,office/page}.tsx`, `src/data/home.ts`, `docs/change-requests/2026-11-26-social-wall.md`.
  CMS side : `backend/app/Content/{Schema,ImageSpecs}.php`, `backend/app/Services/SocialEmbed.php`,
  `backend/app/Http/Controllers/Admin/ContentController.php`, `backend/config/{cms,services}.php`, `backend/.env.example`,
  `frontend/src/{sections/registry.ts,sections/SiteRender.tsx,lib/types.ts,pages/Website.tsx}`,
  `docs/change-requests/2026-11-26-social-posts.md`.
  Follow-ups: match the designer's 9:16 frames when they arrive; embedded players if D4 = global; MP4 upload in the
  media library (now an MP4 link); `META_OEMBED_TOKEN` on the server for Instagram covers; editor guide chapter (C6).
- [ ] F5 Mobile layouts for F3–F4 (Figma has desktop only). The Compare page has its own mobile layout already.

## CMS
- [ ] C1 Quiz fields on products: use (gaming / office / both), priority (performance / comfort / quiet),
  connection (wireless / wired), optional "Why this suits you" sentence.
- [ ] C2 Quiz page content: questions, answers, step photos (fixed slot sizes), results heading and intro.
- [x] C3 Social posts collection + Community wall settings and section (see F4).
- [ ] C4 Compare page content: banner photo and text, category tile photos, step labels. They're in code for now.
- [ ] C5 Image slot sizes (ImageSpecs) and visual-editor support for every new image and block above.
- [ ] C6 Editor guide chapters for the quiz, social posts, compare page and colour photos.
- [x] U7.5 Landing pages: "Product launch" and "Promotion" templates built from existing website sections
  (done 2026-11-26, committed and deployed: `reddragon-cms/docs/change-requests/2026-11-26-landing-pages.md`,
  `docs/change-requests/2026-11-26-landing-pages.md`).
- [x] Team product list (1007) checked and missing specs, In the box and typos filled on staging, 2026-11-27
  (`reddragon-cms/docs/change-requests/2026-11-27-product-details-from-team-list.md`). 367 issues left for the team:
  `reddragon-cms/docs/products/Product-check-2026-11-27.xlsx`.
- [x] Product form: "Product Details panel" section laid out as on the website, with a live preview; the unused
  "Key specifications" list removed. Website "In the Box" now shows the CMS list. Committed and deployed 2026-11-27
  (`reddragon-cms/docs/change-requests/2026-11-27-product-form-like-website.md`,
  `docs/change-requests/2026-11-27-in-the-box-list.md`).
- [ ] Owner: check the product form on staging (e.g. CASTOR PRO K631RGB-PRO-P → Product Details panel) against
  its product page.
- [x] Homepage "Discard changes" (done 2026-11-26, committed and deployed: `reddragon-cms/docs/change-requests/2026-11-26-homepage-discard.md`).
- **Planned (owner, 2026-11-28): spec masters inside the CMS.** Master tables (spec groups, specs, options, category
  templates, box items, colours); product values stay JSON keyed by master keys; versions and colours each with SKU and
  their own photos; filters from specs. Decisions taken; masters draft for approval:
  `reddragon-cms/docs/masters/Redragon-Spec-Masters-DRAFT.xlsx` (approved 2026-11-28). Step 2 done and deployed
  2026-11-29 (CMS 1cd593b; masters loaded on staging; `2026-11-28-spec-masters-step-2.md`). Owner: check
  Catalogue → Specifications on staging. Step 3a (product Specifications inputs, Other specs, In the box items; values in `data.spec_values`/`box_items`) deployed 2026-12-04 (CMS 7d02e75). Steps 3b–5 deployed 2026-12-07 (CMS b23f964): colours from the list, SKUs, version spec differences; `specs:standardise` ran on staging (653 products, 71% of lines read; backup `database/before-specs-2026-12-07.sqlite`, free lines in `storage/app/specs-free-lines.csv`); website filters and version panels from the standard values. Owner: check a converted product; add the most common unread names as old names (weight, width, impedance, layout…). CMS admin limited to the owner's IP (`admin-ips` on the server). Plan:
  `reddragon-cms/docs/change-requests/2026-11-28-spec-masters-in-cms.md`. Standalone catalogue plan on hold.
- **Next phase release:** U7.3 review and scheduling: Send for review, field-by-field changes, Send back, publish at a
  set time. Deferred by the owner on 2026-11-26. Until then, the Dashboard's "Not published yet" list shows drafts
  waiting for an Editor.

## Hosting and deploys
- [ ] Faster deploys: pack changed files into one archive and upload over SSH (~1 min instead of ~30 for code
  changes). Needs a deploy-only SSH key: the user adds the private key as a GitHub secret. Waiting for go-ahead.
- [ ] AWS Singapore production: adapt `deploy/china` to `deploy/aws` (CloudFront, SES, S3). Offered, not started.

## Other
- Ask the designer to update the Figma product panels: the site now has one "Product Details" panel instead of
  three, and listing cards no longer let photos bleed past the edges.
- The other session (`reddragon-cms-fe`) added phone and email to the footer and Contact Us (shown only when set
  in the CMS). It's not in Figma, so the designer may want to place it.
