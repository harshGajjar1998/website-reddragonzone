import type { Metadata } from "next";
import { pageMetadata, productTitle } from "@/lib/seo";
import CmsSection, { entryIds } from "@/components/cms/CmsSection";
import { notFound } from "next/navigation";
import KeyFeatures from "@/components/gaming/KeyFeatures";
import BlueprintSection from "@/components/office/BlueprintSection";
import OfficeShowcase from "@/components/office/OfficeShowcase";
import ProductChoice from "@/components/product/ProductChoice";
import ProductHero from "@/components/product/ProductHero";
import ProductPageEnd from "@/components/product/ProductPageEnd";
import ProductStory from "@/components/product/ProductStory";
import ProductJsonLd from "@/components/cms/ProductJsonLd";
import { findCategory, findProduct, getContent } from "@/lib/cms";

export async function generateStaticParams() {
  // API: dynamic data – office product slugs
  return (await getContent()).office.products.map((p) => ({ category: p.category, product: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/office/[category]/[product]">): Promise<Metadata> {
  const { category, product: slug } = await params;
  // API: dynamic data – office product (page metadata)
  const product = findProduct((await getContent()).office.products, category, slug);
  if (!product) return {};
  return pageMetadata(`/office/${category}/${slug}/`, { title: productTitle(product), description: product.description ?? product.tagline, image: product.image.src });
}

/**
 * Office product detail. Every product has the same hero, photos and page end;
 * showcase products also have their feature section and blueprint.
 */
export default async function OfficeProductPage({ params }: PageProps<"/office/[category]/[product]">) {
  const { category: categorySlug, product: slug } = await params;
  const { office, siteUrl } = await getContent();
  // API: dynamic data – office category + product
  const category = findCategory(office.categories, categorySlug);
  const product = findProduct(office.products, categorySlug, slug);
  if (!category || !product) notFound();

  if (product.featured) {
    return (
      <CmsSection ids={entryIds([product], "product")}>
        <ProductJsonLd product={product} siteUrl={siteUrl} categoryName={category.listing.title} />
        <ProductChoice>
          <ProductHero product={product} category={category} hero={product.featured.hero} />
          <OfficeShowcase showcase={product.featured.showcase} />
          <ProductStory product={product} heading={false} />
          <BlueprintSection
            src="/images/office/products/bm4195/blueprint.png"
            alt={`${product.name} exploded view: 2.4GHz + Bluetooth, up to 3 devices, AA battery, 5-level DPI, 250Hz polling rate, silent click`}
            heading={{
              lead: "Built for your",
              accent: "Everyday workflow",
              subtitle: `Unrivaled Internal Assembly of ${product.name}`,
            }}
          />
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
        {product.keyFeatures && <KeyFeatures data={product.keyFeatures} productName={product.name} light />}
        <ProductPageEnd product={product} />
      </ProductChoice>
    </CmsSection>
  );
}
