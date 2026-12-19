# Search on the product pages

## Problem
The search icon in the top bar did nothing on the new product page designs.
- The sample pages (`/samples/product-layouts/`) are static copies of the design, so their header had no script: the search
  icon and the phone menu icon were dead.
- On the real product pages search opens and finds products, but picking another version of the product already on
  screen (for example M601W-RGB while on M601-3) changed the address and not the page.

## What changed
- `public/samples/product-layouts/assets/layout.js`: the search icon opens a panel that searches the live
  `/catalogue.json` (products and versions), and the phone menu icon opens the main links.
- `src/components/product/ProductHero.tsx`: the page follows `?v=<version>` whenever it changes, not only on arrival
  (`VersionFromAddress`). Picking a version on the page also writes it to the address, so the link can be shared.
- The sample pages load `layout.js?v=20261220`: the CDN keeps the old script for up to 7 days. Change the number when the script changes.
- `splitName()` in `ProductHero.tsx`: the model code needs two digits, so "K1NG MAX M918AKB-PRO" shows M918 in red and outlined,
  not K1 (33 product and version names).

## How to check
1. Open a sample page, click the search icon, type `k552`, open a result. On a phone, also open the menu icon.
2. Open `/gaming/mice/m601-3/`, search `m601`, choose M601W-RGB: the name, photos and colour change.
3. Choose another version on the page: the address changes with it; reload keeps the version.
