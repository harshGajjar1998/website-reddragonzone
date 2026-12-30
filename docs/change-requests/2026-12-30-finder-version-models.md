# Firmware & Software Finder: version models are searchable

**Date:** 30 Dec 2026 · **Status:** live

## Why
Customers said drivers and software were missing. The files were there, but the Finder (`/support/search/?q=…`) only matched a product's own slug, name and model. The model on a customer's box is often a **version** shown on another product's page (M735-WL is on the M735BP-WL page, K617CT-RGB on K617GG-RGB). Checked against the old site's 654 models with drivers: searching the box model found the right product for only about 60%. About a third got "Product not found".

## Approach
- `findSupportProduct` (`src/data/pages.ts`) first looks for an exact match on the slug, the model number or any **version model** (`versions[].label` in `/catalogue.json`). Failing that, it looks for the term anywhere in the slug, name, model, keywords or version labels and names.
- The product found is the one whose page holds the files, so its downloads show as before.
- Simulated on the live catalogue, the box model now finds the right product for about 97%. The rest are versions that have no product in the CMS yet.

Content change made with this (CMS, staging and production): 20 driver and manual entries imported on 23 Dec were still drafts, and are now published. Ten others stay in draft, because their files are saved web pages, a text file, an error message or a Google Drive link. The client needs to send the real files.

## Verify
- `/support/search/?q=M735-WL` opens ANKAA M735BP-WL with its downloads.
- `/support/search/?q=K617CT-RGB` opens FIZZ RGB K617GG-RGB.
- Product names and main models still work, for example `?q=K617GG-RGB`.
