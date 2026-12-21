# Combined categories: filters and comparison keep to one product type

**Problem (client, 21 Dec).** In combined categories (Content Creation, PC Components, Gamer Room, Laptop Accessories) the comparison mixed kinds (a webcam page's "Compare similar products" showed microphones; Compare boxes let webcams and microphones share a table), and the filter panel showed every kind's filters at once (monitor sizes next to radiator sizes), with old ticks staying active after switching kind.

**Approach.** The CMS spec filter "Product type" (product facet `Product type: Webcam`) tells the kinds apart. `data/gaming.ts` adds `productType()`, `compareGroup()` and `compareGroupLabel()`; Speakers stays one family (`ONE_FAMILY`), and standalone categories have no product type, so they work as before.
- **Filter panel** (`CategoryListing.tsx`): in a category with 2+ kinds, "Product type" is one choice at a time, kept in the address (`?type=webcam`, together with `?page=`). Picking a kind clears the other ticks and shows only that kind's filters with the options its products have; picking it again or Clear shows every kind, with only the filters every kind uses (plus Featured/New tags).
- **Compare boxes** (`CompareToggle.tsx`, `lib/compare.ts`): the comparison remembers its group; a product of another kind is greyed out with "Compare webcams with webcams". Comparisons of standalone categories are unchanged.
- **Compare page search** (`AddProductModal.tsx`, `ComparePicker.tsx`): a one-kind comparison only offers that kind. The catalogue file carries each product's `type`.
- **Product page** (`productFacts.ts` `similarProducts`): "Compare similar products" picks the same kind only.

**Coolers as one type (owner OK, 21 Dec).** The CMS types "CPU air cooler" and "Liquid cooler" show on the website as one "Cooler" (`MERGED_KINDS` in `lib/cms/index.ts`), in the filters and in Compare. The CMS keeps them apart, since each has its own specs (radiator size only on liquid coolers); product pages still name the exact type.

**Known gap.** PC cases, case fans, air coolers, gamer-room and laptop-accessory kinds have no filterable specs in the CMS spec masters yet, so they show only "Product type".

**Verify.** `/gaming/content-creation/`: tick Webcam → only webcams and their filters; tick a webcam's Compare → microphones' Compare boxes greyed out. Open a webcam's page → its comparison table holds webcams only. `/gaming/pc-components/?type=monitor` → monitor filters only; switch to Liquid cooler → monitor ticks gone, Radiator size shown. Keyboards, mice, headsets, speakers: unchanged.
