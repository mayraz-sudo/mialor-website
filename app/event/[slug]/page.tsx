import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OrderTerms, PageHero, ProductGrid } from "@/components/ui";
import { CATS, EVENTS, catOf, eventBySlug, eventHref, productsForEvent } from "@/lib/taxonomy";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const e = eventBySlug((await params).slug);
  return e ? { title: `מתנות לאורחים ל${e.title} | MIALOR`, description: e.blurb } : {};
}

export default async function EventPage({ params }: Params) {
  const ev = eventBySlug((await params).slug);
  if (!ev) notFound();
  const products = productsForEvent(ev.slug);
  const groups = [
    ...CATS.map((c) => ({ title: c.title, href: `/category/${c.slug}`, items: products.filter((p) => catOf(p) === c.slug) })),
    { title: "עוד מארזים", href: "/products", items: products.filter((p) => catOf(p) === null) },
  ].filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero eyebrow="מתנות לאורחים" title={ev.title} text={ev.blurb} image={ev.image} crumbs={[{ label: "בית", href: "/" }]} />
      <nav aria-label="אירועים" className="sticky top-16 z-30 border-b border-line bg-bg/95 backdrop-blur md:top-[74px]">
        <ul className="no-scrollbar mx-auto flex max-w-[1240px] gap-2 overflow-x-auto px-4 py-3 sm:px-5">
          {EVENTS.map((e) => (
            <li key={e.slug}>
              <Link href={eventHref(e.slug)} className="chip" aria-current={e.slug === ev.slug ? "page" : undefined}>
                {e.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="bg-bg py-8 md:py-12">
        <div className="mx-auto max-w-[1240px] space-y-12 px-4 sm:px-5">
          {groups.map((g) => (
            <section key={g.title} aria-label={g.title}>
              <h2 className="mb-5 flex items-baseline gap-3 font-serif text-[1.6rem] md:text-[2rem]">
                {g.title}
                <span className="font-sans text-[0.85rem] text-muted">{g.items.length}</span>
              </h2>
              <ProductGrid products={g.items.slice(0, 12)} />
              {g.items.length > 12 && (
                <div className="mt-6 text-center">
                  <Link href={g.href} className="btn btn-secondary">
                    לכל {g.title} ({g.items.length})
                  </Link>
                </div>
              )}
            </section>
          ))}
          <OrderTerms />
        </div>
      </div>
    </>
  );
}
