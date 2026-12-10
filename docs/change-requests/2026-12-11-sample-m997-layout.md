# Temporary sample: M997 product page with every redragonzone image

## Problem (client request)
- The client wants every product page to look like the live M997-ULT page (`/gaming/mice/m997-ult/`).
- The page should have:
  - a hero with the description, Product Details, Manuals & Software, Where to Buy, colour options and model variants;
  - images below the hero: a landscape banner, then 2 or 3 square images, then another banner, and so on.
- Every product image should come from redragonzone.com, with none missed.
- Before any rollout, the client needs a sample page to approve.

## Approach
- `public/samples/m997-layout/index.html` is a static page built from the live M997-ULT page's own HTML and CSS. The hero is
  unchanged: silver background, dark panel, dragon mark, outlined model name, main photo and 3 thumbnails.
- It adds a Model switch (M997-ULT / M997-PRO-1K).
- Colour and model change the hero photos and the banner and square images below.
- Images come from the redragonzone JSON API (`/product/itemDetail?id=894` and `?id=893`): views, banners, feature squares
  and the main photo. They are converted to WebP and saved in `public/samples/m997-layout/img/`.
- The CSS in `css/` is copied from the site build, with font URLs pointing to `/_next/static/media/`.
- The page has `noindex` and is not linked from the site.

## Known limits
- redragonzone hero views are 482×320, so they look soft at hero size.
- redragonzone has no real product descriptions, so the page uses placeholder text.
- The CMS and the real product template are unchanged. They wait for the client's approval.

## Verify
- Open `/samples/m997-layout/` on staging and compare the hero with `/gaming/mice/m997-ult/`.
- Switch colour and model, and check that the images change.
- Open Product Details, Manuals & Software and Where to Buy.

## Remove
- Delete `public/samples/m997-layout/` once the client has decided.
