# Product tags on the website

**Problem:** the CMS now has product tags (Featured, New Arrivals, Best Sellers), but the site didn't use them.

**Approach**
- **New Gears** (homepage and product pages) shows the products tagged New Arrivals, up to 10. A slide written in the CMS still gives the
  product it links to its own text and picture. With no tagged product, the written slides show.
- **Product lists:** Featured first, then New Arrivals, then the rest in the CMS order. Sorting by name ignores tags. A product's versions stay
  where they were.
- **Tags filter:** first in the filters, with only the tags used in that category.
- **Cards:** a label with an icon per tag (star, sparkles, flame, or a plain tag).

**Files:** `src/lib/cms/index.ts` (`newGears`, `listingFor`), `src/components/product/TagBadges.tsx`, `ProductCard.tsx`, `CategoryListing.tsx`.

**How to check:** the homepage's New Gears, then any category page: order, Tags filter and card labels, on desktop and phone.
