# Social wall: posts play on the website

## Problem
Opening a post on the social wall showed only its cover. Play opened the post on YouTube, TikTok or Instagram in a new
tab. The owner wants the reels to play on the website itself (2026-11-29).

## Approach
- `src/data/social.ts`: `embedUrl(post)` turns the post link into the platform's player:
  - **YouTube** (Shorts, `watch?v=`, `youtu.be`, embed links): `youtube-nocookie.com/embed/<id>`, with autoplay,
    inline playback and no unrelated suggestions;
  - **TikTok**: `tiktok.com/player/v1/<id>`;
  - **Instagram** (`/reel/`, `/p/`, `/tv/`): `instagram.com/<type>/<code>/embed/`. Instagram's embed has no autoplay.
- `src/components/social/SocialPostViewer.tsx`: the opened post's stage shows that player in the 9:16 frame and starts
  playing. A self-hosted MP4 still plays in our own player first. A link that can't be embedded keeps the cover with
  "Watch on <platform>".
- The wall itself is unchanged: its cards show our own covers, and nothing loads from the platforms until a post is
  opened. The page stays fast, and no platform cookies are set before then.
- `public/.htaccess` (security policy):
  - `frame-src` now also allows `www.tiktok.com` and `www.instagram.com`;
  - `media-src 'self' https:` is new, so a CMS "Video file (MP4)" link can play. Before, `default-src 'self'` blocked it.

## Notes
- This decides D4 for the social wall in favour of the platform players. YouTube, TikTok and Instagram are blocked in
  mainland China, and TikTok is blocked in India. There, the player stays empty, and "View on <platform>" is still shown.
- Browsers may block autoplay with sound. If they do, YouTube shows its own play button.

## Verify
- `npx tsc --noEmit`.
- On staging Home, open a card on the community wall: the Short plays in the frame. Next and previous switch to the
  next Short.
