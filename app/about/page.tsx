import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ABOUT, PROMISES, whatsappLink } from "@/lib/site";
import { PageHero } from "@/components/ui";
import { IconWhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "אודות | MIALOR",
  description: "הסיפור של MIALOR – מתנות לאורחים בעבודת יד ובהתאמה אישית לאירועים.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow={ABOUT.eyebrow} title={ABOUT.title} image="/images/atmosphere/rachel-row.jpg" crumbs={[{ label: "בית", href: "/" }]} />
      <section className="bg-bg py-12 md:py-20">
        <div className="mx-auto grid max-w-[1100px] items-start gap-10 px-5 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            {/* placeholder – עד שתגיע תמונה אישית של מאי */}
            <Image src="/images/lifestyle/event-table.jpg" alt="מארזי סגולת רחל אמנו מסודרים בשורה על שולחן באירוע" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            {ABOUT.text.map((t) => (
              <p key={t.slice(0, 20)} className="mb-4 text-[1.08rem] leading-[1.95]">
                {t}
              </p>
            ))}
            <p className="mt-6 font-serif text-[1.6rem] text-accent-strong">{ABOUT.signature}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <IconWhatsApp className="h-[18px] w-[18px]" />
                {ABOUT.cta}
              </a>
              <Link href="/products" className="btn btn-secondary">
                לכל המארזים
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-bg-alt py-12 md:py-16">
        <ul className="mx-auto grid max-w-[1100px] gap-3 px-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((p) => (
            <li key={p.title} className="rounded-[22px] bg-surface p-5 ring-1 ring-line/70">
              <p className="font-serif text-[1.25rem]">{p.title}</p>
              <p className="mt-1.5 text-[0.95rem] text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
