# Client issues sheet, first round (25 Dec 2026)

Source: CMS `docs/client-requests/Client Issues/Redragon_Website_V1.0_EN.xlsx` (116 rows, made 24 Dec).

## Why
The client found wrong specs, broken version switches, "Red Dragon" spellings, empty descriptions, wrong
flags and a missing driver on staging. Most rows come from a handful of causes, fixed at the cause.

## Website code
- **Version switch** (rows 23, 71, 72, 74, 108–116, 118). Old-site pages list several versions that all link to
  the same page, so the page picked the first, and the others linked to the page already open (no response).
  - `lib/cms/index.ts`: a version linking to its own page has no link (`here: true`) and switches in place.
  - `data/gaming.ts`: `currentVersion()` prefers the version the address names (`/k552-m-pt/` → K552-M PT);
    `versionName()` puts the version's model in the product name when it has no name of its own;
    `shownVersion()` shows this page's own version's name and photos when the product carries another model's.
  - `ProductHero.tsx`: breadcrumb follows the picked version; `ProductChoice.tsx` `ChosenName` and
    `ProductCompare.tsx`: the "This product" column too (the product pages' `<ProductChoice>` now also wraps
    `ProductPageEnd`; a context provider adds no markup).
- **Manuals & Software** (row 121): the panel showed only Software and Manual groups, never Driver or Firmware
  (`ProductPanel.tsx`). Every product's drivers now show.
- **Flags** (row 122): `StoreFinder.tsx` mapped names to retired codes (Russia → SU, Serbia → YU, Germany → DD,
  United Kingdom → UK). Retired codes are skipped.

## CMS content (staging; backups `database/before-client-issues-20261225-*`, `before-client-content-20261225-*`)
- Specs of 64 products (rows 2–22, 59–104, 119): Connection, Switch type, Layout, Number of keys as the client
  stated; the "Switches" line removed where it only repeated the switch type. K596-RGB set to Wired + 2.4 GHz
  (the row's own text). K768VI-PRO's key count left for the client (rows 21 and 119 differ).
- Text: M997-ULT description (it described M997-PRO-1K); descriptions for GMQ3212RVC, GMQ3225RVC, GMQ3418RVC,
  GMQ4966RMC, BM24V17F from their specs; taglines of K552-BB-3 (wired), K552-M-PT (wired), K530-RGB (tri-mode);
  K628-RGB 78 keys; S151W version Connection Wired; CA-604B-PRO renamed (was "H604").
- K714 and K769OFL-M set to draft (off the website, kept in the CMS).
- Micro Center (US) is a Retail store; the Gaming social wall intro no longer names Redragon India.
- The 15 category introductions ("Red Dragon", gaming text on Office pages): new text per category saved as
  **drafts**, for the owner to read before publishing.

## Not in this round
Mouse pad descriptions (P008–P039: no specs on either site), photos (rows 1, 20, 70, 86, 94, 103, 105),
Office Combo banner (55), compare page cards (119), and the client questions (K768VI-PRO keys, K596-RGB,
K705WG-R-PRO switch, K717WB description file, M806 version, P022/P039 wrist rests).

## Verify
`tsc` and eslint pass. Local dev server against the staging CMS at 1440/1024/390: K552-M-PT, M916B-STD-1K, S151,
K556-SE-BLUE, M997-ULT and the other version pages open on the right version and switch title, breadcrumb,
compare column and photos; K768VI-PRO's panel lists its driver and manual; Where to Buy shows RU/RS/US/IN flags
and Micro Center under Nearby; K556-PRO's table says Wired, 2.4 GHz, Bluetooth; 7176 says Magnetic with no
duplicate Switches row; no sideways scroll.
