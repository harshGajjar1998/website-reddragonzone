# News posts from redragonzone.com; article page without author or quote

**Problem (client, 21 Dec).** All Latest News posts had placeholder text. redragonzone.com has no news page, but its Press pages hold full articles for 3 of our posts and 6 events.

**Content (staging CMS, one-off script, backup `before-news-import-20261221-101348.sqlite`, every change in History).**
- Real text and dates for Comic Frontier 22 Indonesia, ARTEMIS K719 PRO (Character Story) and H891 NYX PRO (retitled “Redragon Unveils the H891 NYX PRO Wireless Headset”). Their cover images stay.
- 6 new Events posts with cover photos fitted to 1376 × 766: GamingCon Bharat 2026, Global Sources Hong Kong 2026 (wrap-up, invitation), Global Sources Exhibitions April 2026, CES 2026 (Micro Center, preview).
- The articles have no author or quote, so those fields are empty.

**Website.** `components/blog/ArticleDetail.tsx` leaves out the date, author row (and photo, position) and quote box when they're empty, instead of an empty grey box and a missing photo.

**Verify.** `/blog/` page 2 lists the 6 event posts; each article shows its text, photo and date, no author row and no empty quote box (checked at 1440 and 390px, no broken images or overflow). The 4 sample posts still show their author and quote.
