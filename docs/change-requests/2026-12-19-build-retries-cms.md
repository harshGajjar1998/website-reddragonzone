# Build: try the CMS again before failing (2026-12-19)

**Why:** two staging deploys in a row failed with "fetch failed" while the CMS was answering normally elsewhere. One refused connection
was enough to fail a deploy, and so a publish.

**What:** `scripts/build.mjs` tries up to 5 times, waiting 15, 30, 45 and 60 seconds, and prints the real cause (for example ECONNRESET).
It still fails if the CMS can't be reached, so an incomplete site is never uploaded.

**Verify:** the deploy log shows "CMS bundle saved for this build". With a wrong `CMS_API_URL`, it shows 5 tries and fails.
