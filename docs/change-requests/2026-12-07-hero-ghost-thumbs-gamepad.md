# Hero ghost text size, H894 thumbnails, gamepad pop-out

## Problem
The owner (2026-12-07):
- **`UI-Errors/7.png`:** the outlined product name behind the hero copy is too big. At 140px it ran under the photo
  and was cut off at the bottom of the banner.
- **`UI-Errors/8.png`:** on the H894 slide, the 2nd and 3rd thumbnails show the headset cut off. Those files were
  close-up crops from the design.
- **`UI-Errors/9.png`:** on the "Choose Your Gears" Gamepads card, the gamepad stays inside the card. On the Mice,
  Headsets and Keyboards cards the photo pops out of the top.

## Changes
- **`HeroSection`:** the two ghost lines are now 80px and sit under the button inside the 520px copy column. They are
  clipped to that column with an ellipsis if a name is longer, so they never reach the photo or the banner edge.
  Phones don't show them.
- **`CategoryCard`:** the photo sits in the upper part of its rising frame (`object-[50%_30%]` instead of
  `object-bottom`). A wide product like the gamepad now pops out of the card like the tall ones. The whole photo still
  fits the frame.
- **CMS content (staging; database backed up first to `database/before-hero-thumbs-*.sqlite`):**
  - The H894 hero thumbnails are now three full photos from the media library: angled with the mic, front view, and
    with its cables.
  - The M997 slide's ghost text read "PRISM / POPVU 87", another product's name. It now reads "PRISM / PRO M997".
  - Both the published and draft copies of the home page were updated.

## Verify
- `npx tsc --noEmit`.
- Home hero at 1024, 1440 and 1920px: the outlined name lines are smaller, sit under the button, and don't reach the
  photo.
- H894 slide: three whole headsets in the thumbnail column.
- Home "Choose Your Gears": the gamepad rises above its card like the mouse and headset.
