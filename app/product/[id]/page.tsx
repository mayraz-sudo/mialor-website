import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import OrderBuilder from "@/components/OrderBuilder";
import ProductGallery from "@/components/ProductGallery";
import { ProductGrid } from "@/components/ui";
import { DELIVERY, PRODUCTS, formatAmount, productById, smallQtyPrice } from "@/lib/site";
import { catBySlug, catHref, catOf, containImage, isDesign, productsInCat, qtyRule } from "@/lib/taxonomy";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = productById((await params).id);
  if (!p) return {};
  return {
    title: `${p.name} | MIALOR`,
    description: p.description,
    openGraph: { title: p.name, description: p.description, images: p.images[0] ? [p.images[0]] : [] },
  };
}

export default async function ProductPage({ params }: Params) {
  const product = productById((await params).id);
  if (!product) notFound();
  const slug = catOf(product);
  const cat = slug ? catBySlug(slug) : undefined;
  const related = (slug ? productsInCat(slug) : PRODUCTS).filter((p) => p.id !== product.id).slice(0, 4);
  const design = isDesign(product);
  const special = smallQtyPrice(product);

  const facts = [
    { label: "כמות", value: qtyRule(product) },
    { label: "זמן הכנה", value: product.leadTime },
    ...(product.customization ? [{ label: "התאמה אישית", value: product.customization }] : []),
    ...(!design ? [{ label: "איסוף ומשלוח", value: `${DELIVERY.pickup}, או ${DELIVERY.shipping}` }] : []),
  ];

  return (
    <>
      <section className="bg-bg">
        <div className="mx-auto max-w-[1240px] px-4 pb-12 pt-4 sm:px-5 md:pb-20 md:pt-8">
          <nav aria-label="מיקום בעמוד" className="mb-4 text-[0.85rem] text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-ink">
                  בית
                </Link>
              </li>
              <li aria-hidden>/</li>
              {cat ? (
                <li>
                  <Link href={catHref(cat.slug)} className="hover:text-ink">
                    {cat.title}
                  </Link>
                </li>
              ) : (
                <li>
                  <Link href="/products" className="hover:text-ink">
                    כל המארזים
                  </Link>
                </li>
              )}
            </ol>
          </nav>

          <div className="grid gap-7 md:grid-cols-2 md:gap-12 lg:gap-16">
            <div className="min-w-0 md:sticky md:top-24 md:self-start">
              <div className="overflow-hidden rounded-[24px]">
                <ProductGallery product={product} contain={containImage(product)} />
              </div>
            </div>

            <div className="min-w-0">
              {cat && <p className="t-label">{cat.title}</p>}
              <h1 className="mt-1.5 font-serif text-[2rem] leading-[1.15] text-balance md:text-[2.6rem]">{product.name}</h1>

              {product.priceFrom !== null && (
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <div className="rounded-2xl bg-bg-alt px-4 py-2.5">
                    <p className="text-[0.8rem] text-muted">{design ? "מחיר" : `מחיר ליחידה · ${product.minQty}+ יחידות`}</p>
                    <p className="font-serif text-[1.5rem] leading-tight tabular-nums">
                      {formatAmount(product.priceFrom)} <span className="text-[0.9rem] text-muted">{product.unit}</span>
                    </p>
                  </div>
                  {special !== null && (
                    <div className="rounded-2xl border border-line px-4 py-2.5">
                      <p className="text-[0.8rem] text-muted">10–{product.minQty - 1} יחידות</p>
                      <p className="font-serif text-[1.5rem] leading-tight tabular-nums">
                        {formatAmount(special)} <span className="text-[0.9rem] text-muted">{product.unit}</span>
                      </p>
                    </div>
                  )}
                </div>
              )}

              <p className="mt-5 text-[1.03rem] leading-[1.85] text-muted">{product.description}</p>

              <div className="mt-6">
                <OrderBuilder product={product} />
              </div>

              <dl className="mt-6 divide-y divide-line rounded-[22px] border border-line bg-surface px-4">
                {facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3.5 text-[0.95rem]">
                    <dt className="font-medium">{f.label}</dt>
                    <dd className="text-muted">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-bg-alt py-12 md:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-5">
            <h2 id="related-title" className="t-h2 mb-8 text-center">
              {cat ? `עוד ${cat.title}` : "עוד מארזים"}
            </h2>
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}
