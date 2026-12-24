import type { Metadata } from "next";
import { pageMetadata, productTitle } from "@/lib/seo";
import CmsSection, { entryIds } from "@/components/cms/CmsSection";
import { notFound } from "next/navigation";
import ExplodedBlueprint from "@/components/gaming/ExplodedBlueprint";
import FeaturedShowcase from "@/components/gaming/FeaturedShowcase";
import KeyFeatures from "@/components/gaming/KeyFeatures";
import ProductChoice from "@/components/product/ProductChoice";
import ProductHero from "@/components/product/ProductHero";
import ProductPageEnd from "@/components/product/ProductPageEnd";
import ProductStory from "@/components/product/ProductStory";
import ProductJsonLd from "@/components/cms/ProductJsonLd";
import { findCategory, findProduct, getContent } from "@/lib/cms";

export async function generateStaticParams() {
  // API: dynamic data – gaming product slugs
  return (await getContent()).gaming.products.map((p) => ({ category: p.category, product: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/gaming/[category]/[product]">): Promise<Metadata> {
  const { category, product: slug } = await params;
  // API: dynamic data – gaming product (page metadata)
  const product = findProduct((await getContent()).gaming.products, category, slug);
  if (!product) return {};
  return pageMetadata(`/gaming/${category}/${slug}/`, { title: productTitle(product), description: product.description ?? product.tagline, image: product.image.src });
}

/**
 * Gaming product detail. Every product has the same hero, photos and page end;
 * showcase products also have their feature section and exploded view.
 */
export default async function GamingProductPage({ params }: PageProps<"/gaming/[category]/[product]">) {
  const { category: categorySlug, product: slug } = await params;
  const { gaming, siteUrl } = await getContent();
  // API: dynamic data – gaming category + product
  const category = findCategory(gaming.categories, categorySlug);
  const product = findProduct(gaming.products, categorySlug, slug);
  if (!category || !product) notFound();

  if (product.featured) {
    const { featured } = product;
    return (
      <CmsSection ids={entryIds([product], "product")}>
        <ProductJsonLd product={product} siteUrl={siteUrl} categoryName={category.listing.title} />
        <ProductChoice>
          <ProductHero product={product} category={category} hero={featured.hero} />
          <FeaturedShowcase showcase={featured.showcase} />
          <ProductStory product={product} heading={false} />
          {featured.exploded && (
            <ExplodedBlueprint
              productName={product.name}
              parts={featured.explodedParts ?? []}
              mobileImage={featured.mobileExploded}
            />
          )}
          <ProductPageEnd product={product} />
        </ProductChoice>
      </CmsSection>
    );
  }

  return (
    <CmsSection ids={entryIds([product], "product")}>
      <ProductJsonLd product={product} siteUrl={siteUrl} categoryName={category.listing.title} />
      <ProductChoice>
        <ProductHero product={product} category={category} />
        <ProductStory product={product} />
        {product.keyFeatures && <KeyFeatures data={product.keyFeatures} productName={product.name} />}
        <ProductPageEnd product={product} />
      </ProductChoice>
    </CmsSection>
  );
}
