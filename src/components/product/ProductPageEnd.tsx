import CmsSection from "@/components/cms/CmsSection";
import CommunitySection from "@/components/home/CommunitySection";
import FeaturedProductsSection from "@/components/home/FeaturedProductsSection";
import NewsletterSection from "@/components/office/NewsletterSection";
import ProductCompare from "@/components/product/ProductCompare";
import SocialWall from "@/components/social/SocialWall";
import type { GamingProduct } from "@/data/gaming";
import { getContent } from "@/lib/cms";

/**
 * The same end on every product page: Compare, New Gears, the email sign-up (Press Contact; Office pages
 * use the Office one) and the community wall. New Gears is the homepage's own section, so it follows its content.
 */
export default async function ProductPageEnd({ product }: { product: GamingProduct }) {
  const { gaming, office, home, social } = await getContent();
  const isOffice = product.range === "office";
  const gears = home.blocks.find((b) => b.type === "featured");
  const wall = home.blocks.find((b) => b.type === "social");

  return (
    <>
      <ProductCompare product={product} products={(isOffice ? office : gaming).products} />
      {gears && gears.products.length > 0 && (
        <CmsSection ids={gears.ids}>
          <FeaturedProductsSection products={gears.products} />
        </CmsSection>
      )}
      {isOffice ? (
        // API: dynamic data – office newsletter content
        <CmsSection ids={["singleton:office_page"]}>
          <NewsletterSection {...office.newsletter} />
        </CmsSection>
      ) : (
        <CmsSection ids={["shared:community"]}>
          <CommunitySection />
        </CmsSection>
      )}
      {social && (
        <CmsSection ids={wall?.ids ?? ["singleton:social_wall"]}>
          <SocialWall wall={social} heading={wall?.heading} />
        </CmsSection>
      )}
    </>
  );
}
