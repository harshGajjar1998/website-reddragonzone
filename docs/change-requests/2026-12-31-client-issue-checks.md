# Client issue list (31 Dec 2026): website fixes and live-site checks

## Problem
The client's issue list showed problems that only a check of the live site finds. Examples: old URLs returning 404, "South America" offered as a country, duplicate card names, and web addresses made of numbers. We had no repeatable way to catch these before the client does.

## Approach
- `src/data/pages.ts`: "South America" removed from the Where to Buy country list (it is a region; it was copied from the old site).
- New `scripts/check-site.mjs` (`npm run check -- <url> [--full]`): read-only checks of a live site, with exit code 1 on failure.
  - TC-03: every product is in sitemap.xml.
  - TC-04: sitemap pages answer 200.
  - TC-09: only countries in the country list.
  - TC-10 and TC-11: downloads are real files and their links work.
  - TC-12: old-site URLs redirect with 301.
  - TC-14: every product has a photo.
  - TC-17: no two cards in a category share a name.
  - TC-19: readable web addresses.
- The data fixes and the CMS checks (`php artisan content:check`) are in reddragon-cms: `docs/change-requests/2026-12-31-client-issue-fixes-and-checks.md`.

## Verify
`node scripts/check-site.mjs https://deepskyblue-alligator-608845.hostingersite.com` and `node scripts/check-site.mjs https://www.redragonzone.com` both pass once the builds have finished. Add `--full` for every page, download and photo (about 2,700 requests).
