# Blog shows Events only (28 Dec 2026)

## Problem
The client wants the blog page to show only Events posts for now: hide every Guides and Latest Hardware post, show "Coming soon" in the Guides and Newsletter tabs, and add an Events tab.

## Approach
- **CMS content (staging):** the 6 published Guides (#16–19) and Latest Hardware (#20–21) posts were set to draft. They stay in the CMS and can be published again. Blog settings tabs are now Guides, Newsletter, Events. 7 Events posts stay live. Backup: `database/before-blog-events-20261228-125111.sqlite`.
- **Website:** the empty-tab message in `src/components/blog/BlogListing.tsx` now says "Coming soon" instead of "No articles in this category yet." It shows for any tab with no posts, so Guides and Newsletter show it until posts are published there.

## Verify
`/blog/`: Browse all and Events list only Events posts; Guides and Newsletter show "Coming soon"; the old Guides/Latest Hardware post URLs are gone after the rebuild.
