# Brand name is "Redragon", not "Redragon Zone"

**Problem (client, 21 Dec, 4 screenshots of the news pages).** "Only our website domain is www.redragonzone.com; everywhere else just keep Redragon." The site said "Redragon Zone" in the news header, two post texts and the newsletter box.

**Approach.** Every "Redragon Zone", "Redragon zone" and "Red Dragon Zone" written as a name becomes "Redragon". Web addresses stay (redragonzone.com, x.com/redragonzone, linkedin.com/company/redragon-zone, the M919W-ULT driver link).
- Website: `src/components/blog/NewsletterCard.tsx` ("Subscribe to the Redragon newsletter …").
- Staging CMS (one-off script, backup `before-brand-name-20261221-122600.sqlite`, each change in History): news page label and description, post titles/summaries #16 and #20, the social wall video "Redragon at Comic Con" (title and alt text), 7 unpublished placeholder FAQs.
- CMS seed data `backend/database/seeders/data/website.json`: same text, so a fresh install matches.

**Verify.** On staging after the deploy: `/blog/` header reads "Redragon Blog" / "Explore the newest Redragon gaming peripherals …", the newsletter card reads "Subscribe to the Redragon newsletter", and the two posts read "Redragon". A search of the public content bundle finds "Redragon Zone" nowhere outside web addresses.
