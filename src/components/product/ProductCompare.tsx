import Image from "next/image";
import Link from "next/link";
import { ChosenName } from "@/components/product/ProductChoice";
import { productHref, type GamingProduct } from "@/data/gaming";
import { comparisonRows, similarProducts } from "@/data/productFacts";

const cell = "border-b border-[#e3e3e3] px-3 py-3.5 text-left font-lexend text-[14px] leading-[1.4] [overflow-wrap:anywhere] lg:px-5 lg:py-4 lg:text-[16px]";
/** The row names stay in view while the table scrolls sideways on phones */
const first = "sticky left-0 z-1 w-[104px] bg-white lg:w-[190px]";
const mine = (i: number) => (i === 0 ? "bg-[#f6f6f7]" : "");

// API: dynamic data – this product and the most similar ones, with their CMS specs
/** "Compare similar products": this product beside up to three like it. Hidden when there is nothing to compare. */
export default function ProductCompare({ product, products }: { product: GamingProduct; products: GamingProduct[] }) {
  const columns = [product, ...similarProducts(product, products)];
  const rows = comparisonRows(columns);
  if (columns.length < 2 || !rows.length) return null;

  return (
    <section aria-labelledby="compare-similar" className="bg-white">
      <div className="page-frame px-4 pt-12 pb-14 lg:px-20 lg:py-[72px]">
        <h2 id="compare-similar" className="mb-8 text-center font-lexend-exa text-[28px] font-medium leading-[1.2] text-[#444] lg:mb-12 lg:text-[40px]">
          <span className="text-crimson">Compare</span> similar products
        </h2>
        <div tabIndex={0} role="region" aria-labelledby="compare-similar" className="overflow-x-auto overscroll-x-contain">
          <table className="w-full min-w-[640px] table-fixed border-separate border-spacing-0 text-ink">
            <thead>
              <tr>
                <td className={`${cell} ${first}`} />
                {columns.map((p, i) => (
                  <th key={p.slug} scope="col" className={`${cell} ${mine(i)} align-bottom font-normal`}>
                    <span className="relative mb-2.5 block h-[110px] lg:h-40">
                      <Image src={p.image.src} alt="" fill sizes="260px" className="object-contain" />
                    </span>
                    {i ? (
                      <Link href={productHref(p)} className="block font-medium underline underline-offset-[3px] hover:text-crimson">
                        {p.name}
                      </Link>
                    ) : (
                      <>
                        <span className="mb-1 block text-[12px] text-[#c3151c]">This product</span>
                        <span className="block font-semibold">
                          <ChosenName product={{ slug: p.slug, name: p.name, model: p.model, modules: p.modules }} />
                        </span>
                      </>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className={`${cell} ${first} align-top font-medium`}>
                    {row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={columns[i].slug} className={`${cell} ${mine(i)} align-top`}>
                      {value ?? <span className="text-[#6b6b6b]">Not specified</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-center">
          <Link
            href="/compare/"
            className="inline-flex min-h-12 items-center rounded-[4px] border border-ink px-6 font-lexend text-[16px] font-medium text-ink hover:bg-ink hover:text-white"
          >
            Compare other products
          </Link>
        </p>
      </div>
    </section>
  );
}
