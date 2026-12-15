import Image from "next/image";
import Link from "next/link";
import { LOGO, SITE, TERMS, whatsappLink } from "@/lib/site";
import { CATS, EVENTS, catHref, eventHref } from "@/lib/taxonomy";
import { IconInstagram, IconWhatsApp } from "./Icons";

const linkClass = "inline-block py-1 text-bg/75 transition-colors hover:text-bg";

export default function Footer() {
  return (
    <footer className="bg-deep text-bg">
      <div className="mx-auto max-w-[1240px] px-5 pt-14 pb-24 md:pb-12">
        <div className="flex flex-col items-center text-center">
          <Image src={LOGO.mark.src} alt="" width={LOGO.mark.width} height={LOGO.mark.height} className="h-11 w-auto opacity-90" />
          <p className="mt-3 font-serif text-[1.7rem] tracking-[0.25em]" lang="en">
            MIALOR
          </p>
          <p className="mt-1 text-[0.95rem] text-bg/70">מתנות לאורחים שזוכרים · עבודת יד ובהתאמה אישית</p>
          <div className="mt-6 flex gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-gold">
              <IconWhatsApp className="h-4 w-4" />
              <span dir="ltr">{SITE.whatsappDisplay}</span>
            </a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-ghost-light" aria-label="אינסטגרם">
              <IconInstagram className="h-4 w-4" />
              <span dir="ltr">@{SITE.instagram}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 border-t border-bg/15 pt-10 text-[0.95rem] md:grid-cols-4">
          <div>
            <p className="font-serif text-[1.15rem] text-gold">לפי אירוע</p>
            <ul className="mt-2">
              {EVENTS.map((e) => (
                <li key={e.slug}>
                  <Link href={eventHref(e.slug)} className={linkClass}>
                    {e.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-serif text-[1.15rem] text-gold">לפי מוצר</p>
            <ul className="mt-2">
              {CATS.map((c) => (
                <li key={c.slug}>
                  <Link href={catHref(c.slug)} className={linkClass}>
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-serif text-[1.15rem] text-gold">MIALOR</p>
            <ul className="mt-2">
              {[
                ["כל המארזים", "/products"],
                ["אודות", "/about"],
                ["שאלות נפוצות", "/faq"],
                ["יצירת קשר", "/contact"],
              ].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} className={linkClass}>
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-serif text-[1.15rem] text-gold">מידע</p>
            <ul className="mt-2">
              {[
                ["תקנון", "/terms"],
                ["מדיניות פרטיות", "/privacy"],
                ["הצהרת נגישות", "/accessibility"],
              ].map(([l, h]) => (
                <li key={h}>
                  <Link href={h} prefetch={false} className={linkClass}>
                    {l}
                  </Link>
                </li>
              ))}
              <li>
                <a href={`mailto:${SITE.email}`} className={linkClass}>
                  <span dir="ltr">{SITE.email}</span>
                </a>
              </li>
              <li className="py-1 text-bg/75">איסוף עצמי מ{TERMS.city}</li>
            </ul>
          </div>
        </div>

        <p className="mt-10 text-center text-[0.82rem] text-bg/55">
          © {new Date().getFullYear()} MIALOR · כל הזכויות שמורות{TERMS.businessId ? ` · ${TERMS.businessType} ${TERMS.businessId}` : ""}
        </p>
      </div>
    </footer>
  );
}
