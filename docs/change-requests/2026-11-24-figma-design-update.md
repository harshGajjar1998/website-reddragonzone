# Figma design update – 24 Nov 2026

Status: change list drafted, **awaiting owner approval**. No code changed yet.

## Source
Figma "Red Dragonzone V1" (`CJElvK5XeCWL1a7hc9QnOZ`), page **Final design**.
https://www.figma.com/design/CJElvK5XeCWL1a7hc9QnOZ/Red-Dragonzone-V1

## How the changes were found
The 13 Nov audit (`2026-11-13-figma-design-alignment.md`) covered every frame up to node id 3245. The page was
re-mapped and every node with an id of 3246 or higher was listed. New work sits in only these places:
- `3286:1547` "Hero Section 2" ("Perfect Match" hero)
- "Change to be made in design" → **Compare screen**: two new concepts (`3314:1672` A, `3314:1757` C) and components
- "Change to be made in design" → **Social Media Wall** (`3325:2178`, 4 frames)
- "Change to be made in design" → **PERFECT GEAR QUIZ** (`3332:2269`, 5 frames)

Frames that kept their old node ids can't be checked for edits this way. Figma's Starter plan limit stopped further
reads, so a full visual re-check of the older frames was not possible.
No new Figma comments since 6 Oct.

## Changes

### 1. Compare page redesign: "Perfect Match" (`/compare/`)
The designer offers two concepts, both marked REVIEW.
- **Shared:** full-width desk-photo hero, "Perfect **Match**" (Match in red) + one-line intro; category tiles
  Keyboards / Mice / Headset (grey tile, faded outline word, product image, red border when active).
- **Concept A** (`3314:1672`): "Find your next favorite." + search; a 3-column product card grid with a "Compare"
  checkbox on each card; a dark "The right gear is out there. View all models" card; a sticky dark tray "Ready to
  compare · 2 of 3 selected", 3 chips, red "Compare 2 products". This replaces today's separate tray + table flow.
- **Concept C** (`3314:1757`): "Compare your favorites." Step 01 picks a category; step 02 is three searchable model
  dropdowns (the third is optional, with "Skip · compare two"). The spec table sits right below on the same page,
  with a dashed "Add a third product" column and a new "Page links → Visit page" row.
- Spec rows stay as they are now (Overview / Performance & details).
- Files: `src/components/compare/CompareView.tsx`, `CompareBar.tsx`, `CompareToggle.tsx`, `src/app/compare/page.tsx`.

### 2. Find-your-gear quiz, new design (new route, e.g. `/find-your-gear/`)
This replaces the 3 Nov quiz spec, which had 4×4 answers.
- **Question screens (×4):** split layout. Dark left side: red "Find Gear", H1 question, 3 answer rows (number, title,
  sub, →; the selected row has a red left bar), "Back", red-outline "Continue →", and a segmented progress bar.
  Light right side: a huge outline step number (01–04) and a product photo.
  - Q1 "What are we tuning today?": Mice / Keyboard / Headset
  - Q2 "Where does it come alive?": Competitive play / Everyday work / A bit of both
  - Q3 "What matters most to you?": Performance / Comfort / Less noise
  - Q4 "How should it connect?": Wireless freedom / Plug & play / Either is fine
- **Results** (`3332:2090`): dark band "YOUR GEAR. **FOUND.**" + "A shortlist based on your answers…" + red "Start
  again". Three white cards: model, category tag, image, "WHY THIS SUITS YOU" + a sentence, and a red circular →.
- The designer shows no loading, no-match or exit-confirm screens. Reuse the 3 Nov spec for those, styled to match.
- CMS: products need quiz tags (use: gaming/office/both; priority: performance/comfort/quiet; connection:
  wireless/wired) and an optional "why it suits you" sentence. This is a CMS repo change (fields only).

### 3. Social Media Wall (new section)
- **Grid options:** (a) "Community gallery": white, "THE REDRAGON COMMUNITY / SEE WHAT WE CREATE.", platform filter
  pills (Instagram / TikTok / YouTube), a 3-card carousel with "01–03 / 05 posts" progress and arrows; or
  (b) "Bento": grey "SOCIAL WALL", 1 large + 4 small tiles, arrows.
- **Opened-post options:** (a) a light modal with the video on the left and a details panel with "View original
  post"; or (b) a dark immersive view with "View on TikTok" and a "More posts" strip with 01/05 paging.
- CMS: new `social_posts` collection (platform, title, caption, thumbnail, optional self-hosted video, link).
- **China constraint:** Instagram, TikTok and YouTube are blocked in mainland China. No embeds or third-party
  players: thumbnails and video are self-hosted and the platform link opens in a new tab.

## Decisions needed
- D1 Compare: concept A or C?
- D2 Social wall: grid (a) or (b), opened post (a) or (b), and where it goes (Home? Gaming? both?).
- D3 Quiz entry point: the "Perfect Match" hero (`3286:1547`) is used by the compare concepts. Where should the
  quiz be linked from (menu item, a homepage banner)?

## How to verify (after build)
- `/compare/`, the quiz route and the social wall match the Figma frames at 1440 px.
- Mobile adapted from existing patterns (no mobile frames in Figma).
- `npm run build` passes (static export).
