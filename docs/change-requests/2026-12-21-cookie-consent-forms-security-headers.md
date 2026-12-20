# Cookie consent, form consent, Press Contact and security headers

## Problem
- No cookie choice, and the Google map on Where to Buy and product pages loaded by itself.
- Forms didn't say how details are used. Press Contact was saved as a newsletter sign-up.
- The live site sent no security headers: the build replaced our `.htaccess` with the redirects file.

## What changed
- **Banner** (`components/consent/CookieBanner.tsx`, `lib/consent.ts`): Accept all, Reject all (same size) and Choose. Reopened with "Cookie settings" in
  the footer. Asked again after a year or when `VERSION` is raised. Global Privacy Control counts as Reject. Not shown in the CMS preview.
- **Maps and videos** (`ExternalContent.tsx`): Google Maps, YouTube, TikTok and Instagram load only after consent, or with "Show map" / "Show video".
- **Contact form:** required tick box with a Privacy Policy link. **Email-only forms:** one line on what the address is used for
  (`EmailFormNote.tsx`). The wording version is sent with the form (`CONSENT` in `lib/forms.ts`): raise it when the wording changes.
- **Press Contact** (`CommunitySection.tsx`) sends form `press`.
- **`.htaccess`:** headers, HTTPS redirect and the 404 page are kept, redirects are added after them; hidden files answer 404. The build skips the
  redirects rather than pass the server's 64 KB limit. CSP allows Google Maps.
- **Packages:** Next.js 16.4.6, patched build tools. Two moderate notices remain in a lint tool (minimatch); it isn't part of the website.

## How to check
1. Private window: the banner shows; Reject, then Where to Buy shows "Show map" and no request goes to Google.
2. Footer > Cookie settings > allow maps and videos: the map shows.
3. `curl -I https://<site>/` shows Content-Security-Policy and HSTS; `http://` redirects; `/news/` goes to `/blog/`.

Deploy the CMS first: it has to know the `press` form.
