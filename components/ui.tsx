import Image from "next/image";
import Link from "next/link";
import { productHref, type Product } from "@/lib/site";
import { catBySlug, catOf, containImage, isDesign } from "@/lib/taxonomy";

/** כותרת אזור: תווית קטנה, כותרת וטקסט */
export function SectionHead({ eyebrow, title, text, center = true }: { eyebrow?: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-[640px] text-center" : "max-w-[640px]"}>
      {eyebrow && <p className={`ornament text-[0.85rem] font-medium ${center ? "" : "justify-start"}`}>{eyebrow}</p>}
      <h2 className="t-h2 mt-3">{title}</h2>
      {text && <p className="t-lead mt-3">{text}</p>}
    </div>
  );
}

/** כרטיס מוצר: תמונה, שם ומחיר התחלתי ליחידה */
export function ProductTile({ product, sizes = "(min-width: 1024px) 25vw, 50vw", priority = false }: { product: Product; sizes?: string; priority?: boolean }) {
  const cat = catOf(product);
  const img = product.video?.poster ?? product.images[0];
  return (
    <Link href={productHref(product.id)} className="group card-lift img-zoom flex h-full flex-col overflow-hidden rounded-[22px] bg-surface ring-1 ring-line/70">
      <div className="relative aspect-[4/5] overflow-hidden bg-bg-alt">
        {img ? (
          <Image src={img} alt={product.name} fill sizes={sizes} className={containImage(product) ? "bg-white object-contain p-3" : "object-cover"} priority={priority} />
        ) : (
          <div className="grid h-full place-items-center font-serif text-muted">תמונה בקרוב</div>
        )}
      </div>
      <div className="flex flex-1 flex-col px-3.5 pb-4 pt-3 md:px-4">
        {cat && <p className="text-[0.75rem] text-accent-strong">{catBySlug(cat)?.short}</p>}
        <h3 className="mt-0.5 line-clamp-2 font-serif text-[1.08rem] leading-snug md:text-[1.2rem]">{product.name}</h3>
        <p className="mt-auto pt-2 text-[0.92rem] tabular-nums">
          {product.priceFrom === null ? (
            <span className="text-muted">מחיר לפי הזמנה</span>
          ) : (
            <>
              <span className="text-muted">החל מ־</span>
              <span className="font-medium">₪{product.priceFrom}</span>
              <span className="text-muted"> {product.unit}</span>
              {!isDesign(product) && <span className="block text-[0.78rem] text-muted">במחיר כמות: {product.minQty}+ יחידות</span>}
            </>
          )}
        </p>
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {products.map((p) => (
        <li key={p.id}>
          <ProductTile product={p} />
        </li>
      ))}
    </ul>
  );
}

/** כותרת עמוד פנימי עם תמונת רקע */
export function PageHero({ eyebrow, title, text, image, crumbs }: { eyebrow?: string; title: string; text?: string; image?: string; crumbs?: { label: string; href: string }[] }) {
  return (
    <section className="relative overflow-hidden bg-deep text-bg">
      {image && <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-45" />}
      <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/60 to-deep/20" />
      <div className="relative mx-auto max-w-[1240px] px-5 pb-10 pt-14 md:pb-14 md:pt-24">
        {crumbs && (
          <nav aria-label="מיקום בעמוד" className="mb-4 text-[0.85rem] text-bg/70">
            <ol className="flex flex-wrap gap-1.5">
              {crumbs.map((c) => (
                <li key={c.href} className="after:mr-1.5 after:content-['/'] last:after:content-none">
                  <Link href={c.href} className="hover:text-bg">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="text-[0.88rem] font-medium text-gold">{eyebrow}</p>}
        <h1 className="t-display mt-2 max-w-[720px]">{title}</h1>
        {text && <p className="mt-3 max-w-[560px] text-[1.05rem] leading-relaxed text-bg/80 md:text-[1.15rem]">{text}</p>}
      </div>
    </section>
  );
}

/** פס כללי ההזמנה – מוצג באדיבות ובבהירות */
export function OrderTerms({ compact = false }: { compact?: boolean }) {
  const items = [
    { t: "סידורים וספרי קודש", d: "מ־10 יחידות" },
    { t: "מארזים וברכונים", d: "מחיר רגיל מ־15 יחידות" },
    { t: "10–14 יחידות", d: "אפשרי, במחיר מיוחד ליחידה" },
    { t: "עיצוב גרפי", d: "בלי מינימום יחידות" },
  ];
  return (
    <div className={`rounded-[22px] border border-line bg-surface ${compact ? "p-4" : "p-5 md:p-7"}`}>
      {!compact && <p className="font-serif text-[1.3rem]">איך מזמינים כמויות?</p>}
      <ul className={`grid grid-cols-2 gap-3 ${compact ? "" : "mt-4 md:grid-cols-4"}`}>
        {items.map((i) => (
          <li key={i.t} className="rounded-2xl bg-bg-alt/60 px-3 py-3">
            <p className="text-[0.85rem] text-muted">{i.t}</p>
            <p className="mt-0.5 font-medium leading-snug">{i.d}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.88rem] text-muted">אנחנו מכינות מתנות לאירועים בלבד, ולכן אין מכירה של פריטים בודדים ולא מכינות פחות מ־10 יחידות. אין תשלום באתר – ההזמנה נשלחת אלינו בוואטסאפ.</p>
    </div>
  );
}
