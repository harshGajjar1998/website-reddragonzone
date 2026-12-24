# Pending tasks – Redragon website + CMS

Updated 2026-12-21 (older items checked against both repos' commits to 2026-12-10). Hosting: staging on Hostinger; production will be AWS Singapore (no China server).
Design source: Figma "Red Dragonzone V1" (`CJElvK5XeCWL1a7hc9QnOZ`), section "Change to be made in design"
(`3223:4652`), last read 2026-11-26 (newest node 3367). The Figma MCP Starter limit is used up; read the local copy
`Figma/Red Dragonzone V1.fig/` instead (how: memory note `redragon-figma`).

## Next
- [ ] **Client issues sheet (24 Dec, CMS `docs/client-requests/Client Issues/Redragon_Website_V1.0_EN.xlsx`):** round 1 done on staging 25 Dec
  (`docs/change-requests/2026-12-25-client-issues-round-1.md`). Open: owner reads and publishes the 15 category intro drafts;
  round 2 = photos (rows 1, 20, 70, 86, 94, 103, 105), Office Combo banner (BS model), compare cards; client: mouse pad specs
  (P008–P039), K768VI-PRO keys, K596-RGB, K705WG-R-PRO switch, K717WB description file, M806 version, P022/P039 wrist rests.
- [ ] **New redragonzone products (2026-12-23):** fresh export `../reddragon-live-export-2026-12-23` (666 products). 12 new ones
  imported as CMS drafts #688–699 (backup `before-new-products-20261223-104851`; only these 12 were in the import):
  K774-WL, K784-WL (client's "Valo"), K786-WL, K711GBP-WL, K710W-WL, K556BP-RGB-M, M807-ULT, M732-WL, M733-ULT, M921-WL, H931, H386-PRO.
  All 12 tagged New Arrivals, and the 7 on the client's list also Featured (24 Dec, backup `before-new-arrivals-new12-*`); they show once published.
  They have specs and box contents but no photos (the client folders have none for these editions), and the description is a driver
  note to clear. Not done: 6 new versions of existing products (K686-PRO-M BP, K673-PRO-M WG, H510-ULT, H510W-PRO,
  K723-RGB-PRO-JP, K768-WL WG). redragonzone keeps specs and box contents per product, not per version (its H510 page now lists the H510-ULT box), so
  only name, tagline and manual per version are known: wait for client specs and photos. 4 products gone from redragonzone
  (VISION ARGB, BS-7162, GW900, GW800) taken off the site on 24 Dec (backup `before-hide-removed-*`). Never run the full
  import: its dry run would update 648 products and add 2,522 old-site photos and 290 colours.
- [ ] **Client's Featured + New Arrivals list (2026-12-22, CMS `docs/client-requests/Copy of Gaming&Office_New Arrival and Featured Products.xlsx`):**
  live on staging (backups `before-client-tags-*`, `before-featured-cards-*`, `before-featured-grid-*`): 17 products carry both
  tags, 16 old ones untagged; Gaming/Office Featured cards and the Gaming phone list show the client's products (23 Dec).
  About banner text live (backup `before-about-hero-*`). Not on the site, ask the client: Valo 7767, LEVIA K786-WL,
  K774-WL, K686-PRO-M, M807-ULT, M733-WL, M732-WL, H931 MATRIX, H510-Ult, G831, G903, G715, BM-4175. Home banner (CMS, backup `before-home-hero-*`):
  M829OB-WL, H894, K686RGB-M (= client's K686-PRO-M, also tagged), G820 (1 old-site photo, no small photos; ask the client).
  BK-7114BG tagline is all capitals.
- [ ] **Client photos first (2026-12-22):** the client says redragonzone.com photos are AI-made, so client photos (the 4
  `Redragon-Shop-Zone/product_photos_collected/PRODUCT CONTENT-…` folders) replace them wherever possible. Report:
  `../Redragon-photo-sources-2026-12-22.xlsx` (script: CMS `tools/catalogue-photos/photo_source_report.py`). On 665 products: 12,175 photos,
  5,369 from the client, 7,355 from redragonzone (2,439 product photos, 3,383 banners, 1,243 features, 291 lifestyle).
  The client folders have no banners and few feature or lifestyle pictures. "New Website work file" holds manuals only.
  The product groups: 286 have unused client photos (check each, then replace); 22 have used all their client photos; 211 have
  no client photos; 141 only have redragonzone banners, features or lifestyle pictures. 57 client folders (549 photos) are for
  models not on the site. Note: K732WLB-RGB-PRO banners and features are from redragonzone (downloaded 13 Dec), not the client.
  Owner to decide: keep the redragonzone photos where there's no client photo, or remove them (recommended: keep them, and ask the
  client for the missing ones). Then plan the replacement; back up the DB first.
- [ ] **Client round 21 Dec 2026: on staging** (website aa3e5e6 + c303d7e, CMS b255b55; DB backups `before-news-categories-*`,
  `before-menu-six-*`, `before-cabinet-comic-*`, `before-news-import-*` on the server). Done: YouTube → @redragon_channel; combined
  categories filter and compare one product type (coolers merged as "Cooler", "PC case" → "PC Cabinet"); About "Subscribe to
  Redragon"; Latest News in the menu (CMS header limit 6); news categories Latest Hardware / Reviews & Advice / Guides / Events /
  Newsletter; 3 posts with real text and 6 Events posts from redragonzone.com Press; email note no longer spills out of its box.
  Status sheet for the client: `../Redragon-client-status-2026-12-21-v2.xlsx`.
  Waiting on the client: Gaming Keyboard banner image (which banner?); 3 About Us images; text for the 4 sample posts (or unpublish);
  Reviews & Advice and Newsletter posts; where the fake-site alert goes; optional filter specs for cabinets, fans, air coolers.
  Rule since 21 Dec: check every visual change in Chrome at 1440/1024/390 before reporting.
- [ ] **Email service, Press Contact inbox, cookie consent, security (2026-12-21): on staging.** CMS d5c213a; DB backup `database/before-security-20261221.sqlite`. Policy drafts are in the CMS (not published).
  CMS tests all pass (fixed 21 Dec, CMS e923933). Docs: `docs/change-requests/2026-12-21-cookie-consent-forms-security-headers.md`, CMS `…-email-service-press-inbox-security.md`.
  Client/owner: AWS SES account, verified domain, production access and key (CMS Email & privacy); company details and legal review for the policy drafts; how long to keep messages.
  Owner to decide: 3 demo accounts, 2 unused Admin invites (removing a person now moves their history to the removing Admin, CMS b255b55),
  ~27 old database backups on the server, two-step sign-in for Admins.
- [x] **Product tags (2026-12-20), staging:** CMS Catalogue → Tags; New Gears = products tagged New Arrivals; lists go Featured → New
  Arrivals → rest; Tags filter and card labels. CMS 7f9422e; DB backup `database/before-tags-20261220.sqlite`. Tag many products:
  `artisan products:tag`.
- [ ] Owner: check the 14 Featured products. (The "Keywords" placeholder label is gone from 3 products, 2026-12-20.)
- [x] **Colours, 3 missing products, search (2026-12-20), on staging:** 464 colour labels corrected from the photos on 311 products
  (`products:correct-colours`), K568 RGB, K710W-RGB-PRO and M686 added, the broken M918AKB-PRO photo replaced, search on
  the sample pages and version picks from Search fixed. CMS fede79f. DB backup on the server: `database/before-colours-20261220.sqlite`.
- [ ] **Send the client `../redragon-catalogue/client-sheet/2026-12-24-Redragon-client-inputs.xlsx`** (20 Dec check + photos from the old website + their folders not on the site + New products) (every SKU with photo and
  colour, wrong-colour and low-quality photos, data problems, missing content). When it comes back: correct colours, SKU
  codes and specs, remove the wrong-colour photos, load the new photos.
- [x] **New product pages (design approved 2026-12-19):** built, committed, pushed and on staging with the imports (SKUs, photos,
  49 manuals, impedance). DB backup on the server: `database/before-new-product-pages-20261219-1611.sqlite`. Reports and sources: `~/catalogue-import/`. Docs: website `docs/change-requests/2026-12-19-product-page-layout.md`, CMS
  `docs/change-requests/2026-12-19-catalogue-photos-manuals-sku-screen.md` (has the deploy order). Checked in Chrome on 2026-12-19
  (10 products, 4 widths, real data, no faults). Left: owner checks staging.
  Content to fix in the CMS: BM-4186G text says BM4195; M686-RGB says K596, M711-2 says K530, M721-PRO says K585;
  3 old drafts (P407-S, K738-RGB-PRO, S101-3) would bring old photos back;
  7 products can't be saved until an old spec is fixed (H858, HA313, K713RGB-PRO, 7176, CC-2313, BM-4162, GS813). Samples stay at `/samples/product-layouts/` until then. Code backup from
  before: `../redragon-backups/2026-12-19-before-new-product-pages/`.
- [x] **2026-12-20:** colours corrected from the photos (incl. M933-ULT), search on product and sample pages, gaming category cards
  (name at the bottom), 10 FAQs and 43 stores in 17 countries from redragonzone (CMS command `content:sync-faqs-stores`).
- [ ] Owner sends the client `../redragon-catalogue/client-sheet/2026-12-20-Redragon-product-check.xlsx`. Also ask: the "Key Test Tool" and
  "Firmware Rescue Tool" the FAQs mention; stores for Egypt, Iran, Iraq, Jordan, Philippines, Tunisia; is `redragon.es` right for South America;
  is the new Lebanon link right.
- [ ] K734WCG and K734SP need larger photos.
- [ ] **Send the client `docs/client-requests/2026-12-07-Redragon-client-requirements.xlsx`** (reply workbook,
  8f42d5a; source `…-client-requirements.md` + `…-product-content-gaps.csv`, 9 merged duplicates removed in 75aa1d9).
  Owner: confirm whether it has been sent. Waiting on: Q1–Q12 answers (Q12 = approve the 12 drafted FAQs); HD photos (645 of 671 products
  low-res, 62 main photos); 452 descriptions, 230 In the box lists, 170 manuals, 10 mouse-pad specs, 8 taglines.
  When they arrive: load into the CMS, then rebuild staging.
- [ ] Held by the owner: the P407-S draft (unsaved), and thin content for H389/H371/S113-KN-DE (Q7).
- [x] **Test bugs report (2026-12-07)**, all on staging: drop-down for 5+ versions (31 products, 161 versions),
  own colours only (327 products), search links, footer/menu 404s, 8 social networks, Privacy Policy page (needs
  client legal review), 9 products added. Website e26e460 + a722844; CMS 5a7d8b3 + 9cdf423.
- [x] **Search + version cards (2026-12-07, website 709380e):** search results show in the search panel as you
  type (all products and versions); the 395 versions without a page of their own are listed as cards that open their
  product on that version (`?v=`). Owner: test search on staging.
- [x] **2026-12-08, on staging:** Support page hero search with live product suggestions, and the Manuals & Software
  list built from the real product files (60d7081; placeholder "Downloads" collection retired, CMS 37b7f0b). Support
  FAQs: live search with count, topic tabs from the CMS, 12 drafted FAQs (d3af770, CMS b8bc3dd). Site audit fixes
  (ca71a5f). 9 duplicate products merged (CMS 17ddfba). 12 product card links fixed, incl. New Gears BS 7543 and the
  DRAX G902 name (CMS b8bc3dd). Home hero gets keyboard and gamepad slides (CMS 37b7f0b).
- [ ] Q6 Manuals & Software link: goes to the Support page (now a real list); waiting on the client's answer to Q6.
- [x] **Details from Redragon's other sites (2026-12-07):** 159 descriptions (redragonshop.com 89, redragon.com 21,
  old-site feature points 49), 7 In the box lists, 6 manuals. Filled only empty fields; backup
  `database/before-details-*.sqlite`. Deployed.
- [x] ~~Old workbooks~~ superseded by the client requirements workbook (`reddragon-cms/docs/testing/`).
- [x] The old site had 6 products not yet in the CMS: imported 2026-12-07 (fresh export `reddragon-live-export-2026-12-03`, 658 products).
- [x] Category filters from the spec templates, filled from the old sub-category tags (2026-12-07, CMS 9c8db32 + 9630ffa; `specs:standardise --tags`: 545 products, 818 values; backup `database/before-tag-filters-2026-12-07.sqlite`). Empty options are hidden.
- [x] Data checks + Logitech-style filters (2026-12-07, CMS c390b8e + da0f1a9, staging): Catalogue → Data checks; Features group, switch feel, platform, microphone, pad size/surface; `catalogue:check --fix` filled 237 products (backup `~/backups/cms-20261207-1717-before-filters.sqlite`).
  - [x] No "Type" group of old tags on categories with spec filters; it repeated Wired, Tri-Mode, 75%, Webcams… (2026-12-08, `src/lib/cms/index.ts`).
  - [x] Converter slips fixed (2026-12-08, CMS 24940ec): "Numpad" keyboards ("Layout: 10 keys"), "5.75 inches" → 75%, radiator 120 → 240/360, polling 125 → 1000, bt5.0; new check: layout from the name/tagline (35 keyboards). Backup `~/backups/cms-20261207-2025-before-layout-fixes.sqlite`.
  - [ ] Owner: PULSAR GM303 is a streaming microphone filed under Speakers ("5.1 speakers"); move it to Content creation? (its web address changes)
  - [ ] Editors: 360 "Filter value missing" (headset style, pad surface, switch feel…), 674 colour suggestions, 9 layout/key mismatches, 15 impossible values on Catalogue → Data checks.
- [ ] Set `META_OEMBED_TOKEN` on the CMS server for Instagram covers (optional).

Not to commit: `Figma/`. (`UI-Errors/` and `2026-11-24-figma-design-update.md` went into the 2026-12-10 WIP checkpoint 0ea3dee.)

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
- D3 Quiz: built from Figma "PERFECT GEAR QUIZ" (2026-12-04). Still open: where it goes in the menu (editors can add
  it in Header & menu).
- D4 Audience: **global** (owner, 2026-12-04). Social posts embed YouTube/TikTok/Instagram players (679fb9d).
- D6 Compare: keep the pink "differs" rows and the "Where to buy" row? They aren't in concept C.
- Older, from the 13 Nov audit (`2026-11-13-figma-design-alignment.md`), still open: D1 mobile footer style,
  D2 mobile newsletter block, D3 Support mobile category list, D4 Gaming Keyboards mobile hero, D5 product-page
  "Where to Buy" button (also blocks item 7, the Office special page overlap), D7 second contact form design.

## Front-end website
- [x] F1 Compare "Remove" control with the 14 px cross 
- [x] F2 Compare redesign, concept C 
- [x] Product cards: fixed image slot 
- [x] F3 Find-your-gear quiz at `/find-your-gear/` (2026-12-04, b6fa68d): 4 questions, 3 matched products, loading,
  no-match and phone/tablet layouts. Not in the menu yet (D3).
- [x] F4 Social wall built : `src/components/social/*`, `src/data/social.ts`, `src/lib/cms/{index,api}.ts`,
  `src/app/{page,gaming/page,office/page}.tsx`, `src/data/home.ts`, `docs/change-requests/2026-11-26-social-wall.md`.
  CMS side : `backend/app/Content/{Schema,ImageSpecs}.php`, `backend/app/Services/SocialEmbed.php`,
  `backend/app/Http/Controllers/Admin/ContentController.php`, `backend/config/{cms,services}.php`, `backend/.env.example`,
  `frontend/src/{sections/registry.ts,sections/SiteRender.tsx,lib/types.ts,pages/Website.tsx}`,
  `docs/change-requests/2026-11-26-social-posts.md`.
  Embedded players and CMS MP4 videos done (2026-11-29, 679fb9d). Follow-ups: the designer's new social frames
  (see `docs/design-changes-pending.md`); `META_OEMBED_TOKEN`; editor guide chapter (C6).
- [x] F5 Phone/tablet layouts: quiz has its own; 18 pages checked at 320–1024px on 2026-12-04, nothing overflows.
  Open (designer): tablet layout for 1024–1279px.

## CMS
- [x] C1 Quiz fields: not needed. The quiz matches products by category, range, connection and tags, so new
  products join automatically (2026-12-04).
- [ ] C2 Quiz page content in the CMS (questions, answers, step photos): still in `src/data/quiz.ts`.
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
- [x] **Faster deploys (2026-12-20):** one archive over SSH, FTPS as fallback. First run: 1 min 50 s in all, upload 20 s (was ~30 min).
  `docs/change-requests/2026-12-20-faster-deploys.md`; new key: `scripts/setup-deploy-key.sh`.

## Later: AWS production (owner, 2026-12-10: nothing on AWS until everything else is complete; don't suggest it before then)
- [ ] Adapt `deploy/china` to `deploy/aws` (CloudFront, SES, S3).
- [ ] Then on production: copy manuals and drivers (`import:live-site … --only=firmware --files=all`, ~9.3 GB, resumes);
  publish the firmware entries (saved as drafts); fix Google Drive links (`media.mime = 'text/html'` under `downloads/`,
  see CMS change request `2026-11-27-firmware-copy-resume.md`); run `products:name-colours` and `products:tag-filters`.

## Other
- Ask the designer to update the Figma product panels: the site now has one "Product Details" panel instead of
  three, and listing cards no longer let photos bleed past the edges.
- The other session (`reddragon-cms-fe`) added phone and email to the footer and Contact Us (shown only when set
  in the CMS). It's not in Figma, so the designer may want to place it.
