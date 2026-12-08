# Support FAQs: live search, topics from the CMS, heading and answer spacing

## Problem (owner review, `UI-Errors/17.png`)
- **Spacing:**
  - "FAQ's" and "Frequently asked questions" touched: the title had `leading-none` and the subtitle a −2 px top
    margin.
  - In the accordion, the open answer was pulled up into its question by a −24 px margin (`-mt-6`), so they
    touched.
- **Search:**
  - It only filtered after pressing Search, unlike the other searches on the site.
  - The topic tabs (Firmware, Setup, Compatibility, Warranty) were hard-coded. None of the CMS FAQs has a category,
    so every tab except All showed "No FAQs found".
- **Same pattern elsewhere:** the product page blueprint heading ("Exploded Architectural Blueprint / Unrivaled
  Internal Assembly of …") had a −3 px subtitle margin.

## Changes
- **`components/pages/SupportFaqs.tsx`:**
  - **Live search:** filters as you type. Every word must appear in the question or the answer.
    - A live count shows: "3 answers for 'driver' in Setup".
    - "Show all FAQs" appears when nothing matches.
    - The Search button just closes the phone keyboard.
  - **Topic tabs:** built from the FAQs' CMS categories, in the order Firmware, Setup, Compatibility, Warranty,
    then any others. Tabs with no FAQs aren't shown; with no categories at all, only the list shows.
  - **Heading:** title line height 1.2, subtitle 8 px / 12 px below, description 16 px / 20 px below. "FAQs" (not
    "FAQ's"); "Redragon" (the brand's spelling).
- **`components/pages/FaqList.tsx`** (Support, Contact and landing pages):
  - The answer starts below the question with no negative margin, separated by a thin divider and 16–20 px of
    padding.
  - Paragraphs are 12 px apart, with line height 1.6.
  - The question takes the remaining width beside the arrow, so a long question no longer pushes into it.
- **`components/gaming/ExplodedBlueprint.tsx`:** heading line height 1.2, subtitle 12 px below.
- A search of the code for negative top margins on text found no other headings. The remaining ones are scroll
  offsets, an image stack and the phone footer accordion.

## Content (CMS, not changed here)
- **All 7 FAQs are placeholders for an online-shop platform** ("Can I use my own domain for my accessories
  business with Red Dragon Zone?").
- They need replacing with Redragon support questions (drivers, firmware, setup, compatibility, warranty), each
  with a category so the topic tabs appear.

## Verify
- `npx tsc --noEmit` passes.
- `/support/` FAQ block:
  - Typing filters immediately, with a count.
  - A word with no match shows "No answers match your search" and "Show all FAQs".
  - The heading lines and the open answer have clear gaps.
- `/contact-us/` FAQ: the answer spacing is the same.
- Product page blueprint heading: the two lines don't touch.
