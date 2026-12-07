# Website test bugs (owner's report, 2026-12-07)

## Problem
The owner's test report is `UI-Errors/Redragon - Website test bugs.docx`. Checked against staging:
1. P407-S showed P407-L photos.
2. BS-8772BK/CB/GC/GW were missing.
3. Privacy Policy gave a 404.
4. —
5. The footer's Where to buy links gave a 404.
6. Careers and Media Kit gave a 404.
7. Partners gave a 404.
8. Social links were placeholders.
9. Manuals & Software's gave a 404.
10. CA-606/607/608 were missing.
11. GB backpacks were missing.
12. Picking a product in the search panel gave a 404.

Causes:
- **2, 10, 11:** these are versions of one product on the old site. The model switcher held at most 4 versions, so
  products with more had none.
- **1:** the colour import pooled every version's colours.
- **12:** the search panel's CMS links used a `/products/<slug>` path that doesn't exist.

## Changes
- **`ProductOverview`:** more than 4 versions show as a drop-down list (native `<select>`, the old site's pattern)
  instead of buttons. Picking one links to its own page or switches this page to that version.
- **`lib/cms/index.ts`:** a search panel product whose CMS link isn't a product page is matched to its product (by the
  link's last part, then by name). Its link then goes to the real page, so a wrong CMS link can't give a 404.
- **`SOCIAL_NETWORKS`:** added Facebook, TikTok, Discord and LinkedIn, and a proper X icon
  (`public/icons/social-*.svg`, same 16px stroke style).
- **CMS changes:** content and the CMS code, see the CMS change request
  `2026-12-07-test-bugs-versions-colours-social.md`:
  - footer and header links;
  - social links;
  - search links;
  - colour photos;
  - re-import of versions and of new old-site products.

## Follow-up (same day)
- **Privacy Policy (3):** a CMS text page at `/privacy-policy/`, written from what the site actually collects (see
  the CMS change request). It needs the client's legal review.
- **Catalogue (CMS data):**
  - Swatches cleaned on 327 products: each keeps only its own colours.
  - 9 products added: 6 the old site created after the first import, and 3 listed only on redragon.com (H389,
    H371, S113-KN-DE).

## Verify
- `npx tsc --noEmit`.
- `/gaming/pc-components/ca-616b/`, `/gaming/laptop-accessories/gb-127/`, `/office/combo/bs-8772rp87722509/`: a
  drop-down lists every version.
- Search panel → a product opens its page.
- Footer: no 404 links; 7 social icons.
