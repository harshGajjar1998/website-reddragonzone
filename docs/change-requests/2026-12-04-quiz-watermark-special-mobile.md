# Quiz, watermark switch, special page photos, phone and tablet check

## Problem
The owner (2026-12-04):
- asked whether the quiz screens were ready;
- confirmed the audience is global (D4);
- wants the watermark optional from the CMS;
- wants every page to work on phones and tablets;
- reported (`UI-Errors/5.png`) that the special page's feature cards have no proper frame for their photo.

## Changes
- **Find-your-gear quiz (F3):** new page at `/find-your-gear/`.
  - Built from Figma "PERFECT GEAR QUIZ" (`3332:2269`), which has 4 question screens and a results screen.
  - `src/data/quiz.ts` holds the questions and answers (Figma text) and `matchGear()`. It picks 3 products from the
    catalogue by category, range (Gaming or Office), connection and priority tags. It needs no new CMS fields, so a
    new product is included automatically.
  - `src/components/quiz/GearFinder.tsx`:
    - desktop has the 800px dark question panel and the 640px art panel;
    - phones and tablets show the art as a band above the question;
    - also has the loading and no-match states;
    - results show "YOUR GEAR. FOUND." and three 416×432 cards with "Why this suits you".
  - Step art: `public/images/quiz/step-1…4.webp`, from the Figma file. The route is in the sitemap.
- **Dragon watermark switch:**
  - CMS Settings has a new "Product cards" switch (`card_watermark`, on by default).
  - The site puts `data-card-watermark="off"` on `<html>` when it is off, and `globals.css` then hides `.card-watermark`.
  - Files: `layout.tsx`, `lib/cms/{api,index}.ts`, `data/navigation.ts`, `ProductCard.tsx`.
- **Special page feature cards** (`UI-Errors/5.png`):
  - The card photo slot had no frame: a 416×416 box started 40px down a 384px card, so photos covered the title and
    were cut off.
  - `lib/cms/layout.ts` gives `showcase.card` a frame of 368×256, 104px from the top, centred. Every photo, designed
    or new, is fitted inside it.
- **Special page lifestyle photos:**
  - The page already had the product-detail hero; the designer's screenshot is from before 14 Nov.
  - The two wide photos were empty in the CMS, so desktop used the phone photos. HD versions from the Figma file
    (2560×1200 and 2560×1024) are now set on staging.
  - The CMS slot sizes for them are fixed in `reddragon-cms` `ImageSpecs.php`.
- **Phones and tablets:**
  - Checked 18 pages (every page type) on staging at 320, 375, 768 and 1024px wide, with a script that looks for
    sideways scrolling, content past the screen edge, and text under 11px.
  - Nothing overflows. Phone text under 11px was raised:
    - the Gaming and Office featured tiles are now stacked areas, at 12/11px;
    - the Elite Club label and the store finder label are now 11px.

## Not changed
- The quiz isn't in the menu yet. Figma doesn't place it, so the owner decides where it goes; editors can add it in
  Header & menu.
- 1024–1279px (iPads in landscape, small laptops): the desktop design is scaled down to fit, so its smallest print
  (11–12px in Figma) shows at 8–10px. Fixing that needs a tablet layout from the designer.

## Verify
- `npx tsc --noEmit`.
- `/find-your-gear/`: answer the four questions; three products show, each opens its product page.
- CMS Settings › Product cards: switch it off and publish; gaming listing cards no longer show the dragon on hover.
- `/gaming/mice/prism-pro-m997/`: the feature card photos sit inside the cards, and the wide photos are sharp.
- On a phone, the Gaming featured tiles show the name, photo and description without overlap.
