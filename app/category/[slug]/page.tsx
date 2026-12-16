import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OrderTerms, PageHero, ProductGrid } from "@/components/ui";
import { CATS, catBySlug, catHref, groupOf, productsInCat } from "@/lib/taxonomy";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return CATS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = catBySlug((await params).slug);
  return c ? { title: `${c.title} | MIALOR`, description: c.blurb } : {};
}

export default async function CategoryPage({ params }: Params) {
  const cat = catBySlug((await params).slug);
  if (!cat) notFound();
  const products = productsInCat(cat.slug);
  const groups: { title: string; items: typeof products }[] = [];
  for (const p of products) {
    const t = groupOf(p);
    const g = groups.find((x) => x.title === t);
    if (g) g.items.push(p);
    else groups.push({ title: t, items: [p] });
  }
  return (
    <>
      <PageHero eyebrow="לפי מוצר" title={cat.title} text={cat.blurb} image={cat.image} crumbs={[{ label: "בית", href: "/" }, { label: "כל המארזים", href: "/products" }]} />
      <nav aria-label="קטגוריות" className="sticky top-16 z-30 border-b border-line bg-bg/95 backdrop-blur md:top-[74px]">
        <ul className="no-scrollbar mx-auto flex max-w-[1240px] gap-2 overflow-x-auto px-4 py-3 sm:px-5">
          {CATS.map((c) => (
            <li key={c.slug}>
              <Link href={catHref(c.slug)} className="chip" aria-current={c.slug === cat.slug ? "page" : undefined}>
                {c.short}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <section className="bg-bg py-8 md:py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-5">
          <p className="mb-5 text-[0.92rem] text-muted">{products.length} מוצרים</p>
          {groups.length > 1 && (
            <ul className="no-scrollbar mb-8 flex gap-2 overflow-x-auto">
              {groups.map((g, i) => (
                <li key={g.title}>
                  <a href={`#g${i}`} className="chip">
                    {g.title} · {g.items.length}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className="space-y-12">
            {groups.map((g, i) => (
              <section key={g.title} id={`g${i}`} aria-label={g.title} className="scroll-mt-36">
                {groups.length > 1 && <h2 className="mb-5 font-serif text-[1.5rem] leading-tight md:text-[1.9rem]">{g.title}</h2>}
                <ProductGrid products={g.items} />
              </section>
            ))}
          </div>
          <div className="mt-12">
            <OrderTerms />
          </div>
        </div>
      </section>
    </>
  );
}
