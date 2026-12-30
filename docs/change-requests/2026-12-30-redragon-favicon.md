# Redragon favicon

**Date:** 30 Dec 2026 · **Status:** built, checked locally

## Why
The browser tab still showed the default Next.js triangle (`src/app/favicon.ico` from the first commit).

## Approach
- Made the icon from the Redragon dragon in `public/brand/redragon-logo-dragon.png`: the dragon head only (no wordmark, no ®), red on transparent, centred on a square with a small margin.
- `src/app/favicon.ico` holds 16, 32, 48 and 256 px. `src/app/icon.png` (256 px) gives modern browsers a sharp icon. `src/app/apple-icon.png` (180 px) puts the dragon on a dark tile for iPhone home screens.
- Next.js adds the `<link>` tags from these files. An icon set in the CMS (Settings & SEO → favicon) still overrides them, as before (`src/app/layout.tsx`).
- The old icon is backed up in `og_sandbox/redragon-backups/2026-12-30-before-favicon/`.

## Verify
- The page `<head>` links `/favicon.ico`, `/icon.png` and `/apple-icon.png`, and each loads (200).
- The browser tab shows the red dragon.
