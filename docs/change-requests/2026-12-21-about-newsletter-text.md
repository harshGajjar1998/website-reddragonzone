# About Us: newsletter box text

**Problem (client, 21 Dec).** Below the "REDRAGON ELITE CLUB" label, the About Us newsletter box should read "Subscribe to Redragon" with new wording.

**Approach.** Text only, in `src/components/pages/EliteClubNewsletter.tsx`; the label, layout and form are unchanged.
- Heading: "Join the Red Dragonezone" → "Subscribe to Redragon"
- Description: → "Sign up to receive technical updates, exclusive offers, and the latest news from Redragon."

**Fix found while checking (owner's screenshot).** The privacy note under the email forms (added with cookie consent) sat absolutely below the form, so it spilled out of fixed-height boxes: About Us card (cut off), Office newsletter and Home press contact (hung over the next section). The note is now in the flow and these boxes have a minimum height instead of a fixed one (`EliteClubNewsletter.tsx`, `office/NewsletterSection.tsx`, `home/CommunitySection.tsx`); on desktop they grow by about 24–48px. Checked in Chrome at 1440, 1024 and 390px on Home, Office, Blog and About Us: no text outside its box.

**Verify.** `/about-us/`: the box under the shield section shows the label "REDRAGON ELITE CLUB", the new heading and description, and the email form still works.
