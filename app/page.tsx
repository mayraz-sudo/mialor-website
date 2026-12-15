import Image from "next/image";
import Link from "next/link";
import { FAQ, TESTIMONIALS, productById, whatsappLink, type Product } from "@/lib/site";
import { CATS, EVENTS, HOME_FEATURED, catHref, eventHref, productsInCat } from "@/lib/taxonomy";
import { OrderTerms, ProductGrid, SectionHead } from "@/components/ui";
import { IconWhatsApp } from "@/components/Icons";
import FaqList from "@/components/FaqList";

const STEPS = [
  { n: "1", t: "בוחרים את המארז", d: "לפי האירוע או לפי סוג המוצר – ושולחים לנו בוואטסאפ כמות, צבע ותאריך." },
  { n: "2", t: "מתאימים אישית", d: "מיתוג עם שם האירוע, הקדשה אישית או הטבעת שם – כמו שתרצו." },
  { n: "3", t: "מקבלים מוכן לאירוע", d: "המארזים מגיעים ארוזים ומוכנים לחלוקה לאורחים. איסוף עצמי מחולון או משלוח בתיאום." },
];

export default function HomePage() {
  const featured = HOME_FEATURED.map(productById).filter((p): p is Product => Boolean(p));
  return (
    <>
      {/* פתיחה */}
      <section className="relative isolate overflow-hidden bg-deep text-bg">
        <Image src="/images/lifestyle/event-table.jpg" alt="מארזי MIALOR מסודרים בשורה על שולחן מתנות באירוע" fill priority sizes="100vw" className="-z-10 object-cover object-[center_100%] opacity-90" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-deep via-deep/45 to-transparent" />
        <div className="mx-auto flex min-h-[78svh] max-w-[1240px] flex-col justify-end px-5 pb-12 pt-28 md:min-h-[86vh] md:pb-20">
          <p className="text-[0.85rem] tracking-[0.35em] text-gold" lang="en">
            MIALOR
          </p>
          <h1 className="mt-3 max-w-[760px] font-serif text-[2.9rem] leading-[1.05] md:text-[5rem]">מתנות לאורחים שזוכרים</h1>
          <p className="mt-4 max-w-[540px] text-[1.08rem] leading-relaxed text-bg/85 md:text-[1.25rem]">
            מארזים, ברכונים, סידורים ועיצוב גרפי לאירועים – בעבודת יד ובהתאמה אישית, בהזמנה לפי כמות.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-gold">
              לכל המארזים
            </Link>
            <a href="#events" className="btn btn-ghost-light">
              בחירה לפי אירוע
            </a>
          </div>
        </div>
      </section>

      {/* לפי אירוע */}
      <section id="events" className="bg-bg py-14 md:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-5">
          <SectionHead eyebrow="לפי אירוע" title="לאיזה אירוע אתם מחפשים?" text="בחרו אירוע ותראו את כל המארזים שמתאימים לו." />
          <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
            {EVENTS.map((e, i) => (
              <li key={e.slug}>
                <Link href={eventHref(e.slug)} className="img-zoom group relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-deep">
                  <Image src={e.image} alt="" fill sizes="(min-width:1024px) 16vw, 50vw" className="object-cover opacity-85" priority={i < 2} />
                  <span className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/10 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 p-3.5 text-bg">
                    <span className="block font-serif text-[1.35rem] leading-tight md:text-[1.45rem]">{e.title}</span>
                    <span className="mt-1 inline-flex items-center gap-1 text-[0.8rem] text-bg/80">
                      לצפייה במארזים <span aria-hidden>←</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* לפי מוצר */}
      <section className="bg-bg-alt py-14 md:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-5">
          <SectionHead eyebrow="לפי מוצר" title="מה תרצו לתת לאורחים?" />
          <ul className="mt-9 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {CATS.map((c) => (
              <li key={c.slug}>
                <Link href={catHref(c.slug)} className="card-lift img-zoom group flex h-full items-stretch overflow-hidden rounded-[22px] bg-surface ring-1 ring-line/70">
                  <div className="relative w-[38%] shrink-0 overflow-hidden bg-bg">
                    <Image src={c.image} alt="" fill sizes="(min-width:1024px) 14vw, 38vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-4 md:p-5">
                    <h3 className="font-serif text-[1.3rem] leading-tight md:text-[1.45rem]">{c.title}</h3>
                    <p className="mt-1.5 line-clamp-3 text-[0.9rem] leading-relaxed text-muted">{c.blurb}</p>
                    <p className="mt-auto flex items-center justify-between pt-3 text-[0.85rem]">
                      <span className="text-accent-strong">{productsInCat(c.slug).length} מוצרים</span>
                      <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-bg-alt transition-colors group-hover:bg-ink group-hover:text-bg">
                        ←
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* מוצרים מובילים */}
      <section className="bg-bg py-14 md:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-5">
          <SectionHead eyebrow="האהובים שלנו" title="מארזים מובילים" text="המחיר הוא ליחידה, בהזמנה לפי כמות לאירוע." />
          <div className="mt-9">
            <ProductGrid products={featured} />
          </div>
          <div className="mt-9 text-center">
            <Link href="/products" className="btn btn-secondary">
              לכל המארזים
            </Link>
          </div>
        </div>
      </section>

      {/* התאמה אישית */}
      <section className="bg-blush/60">
        <div className="mx-auto grid max-w-[1240px] items-center gap-8 px-5 py-14 md:grid-cols-2 md:gap-14 md:py-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] md:order-2">
            <Image src="/images/lifestyle/personalized-books.jpg" alt="סידורים ותהילים בכריכות בד עם הטבעת שמות אישית" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="ornament justify-start text-[0.85rem] font-medium">בהתאמה אישית</p>
            <h2 className="t-h2 mt-3">כל מארז מספר את הסיפור שלכם</h2>
            <p className="t-lead mt-4">
              מדבקה במיתוג אישי עם שם האירוע, הקדשה אישית בתחתית הברכה, והטבעת שם על סידורים וספרי קודש. אתם בוחרים – אנחנו דואגות לכל פרט.
            </p>
            <ul className="mt-6 space-y-2.5 text-[1rem]">
              {["מיתוג אישי על המארז", "הקדשה בתחתית הברכה או הברכון", "הטבעת שם האירוע על ספרים", "עטיפה מוקפדת ומוכנה לחלוקה"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full bg-gold/25 text-[0.75rem] text-accent-strong">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3 שלבים */}
      <section className="bg-deep py-14 text-bg md:py-24">
        <div className="mx-auto max-w-[1240px] px-5">
          <div className="mx-auto max-w-[640px] text-center">
            <p className="ornament text-[0.85rem] font-medium">איך זה עובד</p>
            <h2 className="t-h2 mt-3">שלושה צעדים פשוטים</h2>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
            {STEPS.map((s) => (
              <li key={s.n} className="rounded-[22px] border border-bg/15 bg-bg/[0.04] p-6">
                <span className="font-serif text-[2.6rem] leading-none text-gold">{s.n}</span>
                <h3 className="mt-3 font-serif text-[1.4rem]">{s.t}</h3>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-bg/75">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* כללי הזמנה */}
      <section className="bg-bg py-12 md:py-16">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-5">
          <OrderTerms />
        </div>
      </section>

      {/* המלצות */}
      {TESTIMONIALS.length > 0 && (
        <section className="bg-bg-alt py-14 md:py-24">
          <div className="mx-auto max-w-[1000px] px-5">
            <SectionHead eyebrow="מה אומרות הלקוחות" title="מילים חמות מהאירועים" />
            <ul className="mt-9 grid gap-4 md:grid-cols-2">
              {TESTIMONIALS.map((t) => (
                <li key={t.name}>
                  <figure className="h-full rounded-[22px] bg-surface p-6 ring-1 ring-line/70">
                    <span aria-hidden className="font-serif text-[3rem] leading-none text-gold">
                      ״
                    </span>
                    <blockquote className="-mt-3 text-[1.02rem] leading-relaxed">{t.quote}</blockquote>
                    <figcaption className="mt-4 text-[0.9rem] text-muted">
                      <span className="font-medium text-ink">{t.name}</span> · {t.event}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* שאלות נפוצות */}
      <section className="bg-bg py-14 md:py-24">
        <div className="mx-auto max-w-[760px] px-5">
          <SectionHead eyebrow="שאלות נפוצות" title="כל מה שרציתם לדעת" />
          <div className="mt-8">
            <FaqList items={FAQ.slice(0, 6)} />
          </div>
          <div className="mt-6 text-center">
            <Link href="/faq" className="link-quiet">
              <span>לכל השאלות</span> ←
            </Link>
          </div>
        </div>
      </section>

      {/* וואטסאפ */}
      <section className="bg-bg px-4 pb-14 md:pb-24">
        <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[28px] bg-deep px-6 py-12 text-center text-bg md:py-16">
          <Image src="/images/lifestyle/event-table.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
          <div className="relative">
            <h2 className="t-h2">מתכננות אירוע? בואו נדבר</h2>
            <p className="mx-auto mt-3 max-w-[460px] text-bg/80">שלחו לנו הודעה בוואטסאפ עם סוג האירוע, התאריך והכמות – ונחזור אליכן עם הצעה.</p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-6">
              <IconWhatsApp className="h-[18px] w-[18px]" />
              שליחת הודעה בוואטסאפ
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
