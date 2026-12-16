import type { Metadata } from "next";
import Link from "next/link";
import { OrderTerms, PageHero, ProductGrid } from "@/components/ui";
import { PRODUCTS } from "@/lib/site";
import { CATS, EVENTS, catHref, catOf, eventHref } from "@/lib/taxonomy";

export const metadata: Metadata = {
  title: "כל המארזים | MIALOR",
  description: "פמוטים, ברכונים, נרות, מארזי הבדלה, סידורים ועיצוב גרפי לאירועים – כל המארזים של MIALOR, בהזמנה לפי כמות.",
};

export default function ProductsPage() {
  const groups = [
    ...CATS.map((c) => ({ id: c.slug, title: c.title, href: catHref(c.slug), items: PRODUCTS.filter((p) => catOf(p) === c.slug) })),
    { id: "more", title: "עוד מארזים", href: "", items: PRODUCTS.filter((p) => catOf(p) === null) },
  ].filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero eyebrow="הקטלוג" title="כל המארזים" text="כל המוצרים לפי קטגוריה. המחירים ליחידה, בהזמנה לפי כמות לאירוע." image="/images/lifestyle/event-table.jpg" crumbs={[{ label: "בית", href: "/" }]} />
      <nav aria-label="קפיצה לקטגוריה" className="sticky top-16 z-30 border-b border-line bg-bg/95 backdrop-blur md:top-[74px]">
        <ul className="no-scrollbar mx-auto flex max-w-[1240px] gap-2 overflow-x-auto px-4 py-3 sm:px-5">
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="chip">
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="bg-bg py-8 md:py-12">
        <div className="mx-auto max-w-[1240px] space-y-14 px-4 sm:px-5">
          <div>
            <p className="t-label mb-3">או בחרו לפי אירוע</p>
            <ul className="flex flex-wrap gap-2">
              {EVENTS.map((e) => (
                <li key={e.slug}>
                  <Link href={eventHref(e.slug)} className="chip">
                    {e.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {groups.map((g) => (
            <section key={g.id} id={g.id} aria-label={g.title} className="scroll-mt-36">
              <div className="mb-5 flex items-end justify-between gap-3">
                <h2 className="font-serif text-[1.6rem] leading-tight md:text-[2rem]">{g.title}</h2>
                {g.href && (
                  <Link href={g.href} className="shrink-0 text-[0.88rem] text-accent-strong underline underline-offset-4">
                    לעמוד הקטגוריה
                  </Link>
                )}
              </div>
              <ProductGrid products={g.items.slice(0, 12)} />
              {g.items.length > 12 && g.href && (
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
