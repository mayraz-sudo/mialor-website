import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/ui";
import { DELIVERY, SITE, whatsappLink } from "@/lib/site";
import { IconInstagram, IconWhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "יצירת קשר | MIALOR",
  description: "דברו איתנו בוואטסאפ על מתנות לאורחים לאירוע שלכם.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="נשמח לשמוע" title="יצירת קשר" text="ספרו לנו על האירוע – ונחזור אליכן עם הצעה מותאמת." image="/images/atmosphere/save-the-date-calla.jpg" crumbs={[{ label: "בית", href: "/" }]} />
      <section className="bg-bg py-10 md:py-16">
        <div className="mx-auto grid max-w-[1100px] gap-8 px-4 sm:px-5 md:grid-cols-[1.2fr_1fr] md:gap-12">
          <ContactForm />
          <aside className="space-y-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="card-lift flex items-center gap-4 rounded-[22px] bg-surface p-5 ring-1 ring-line/70">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#1f7a4d] text-white">
                <IconWhatsApp className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-serif text-[1.2rem]">וואטסאפ</span>
                <span className="text-muted" dir="ltr">
                  {SITE.whatsappDisplay}
                </span>
              </span>
            </a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="card-lift flex items-center gap-4 rounded-[22px] bg-surface p-5 ring-1 ring-line/70">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-bg">
                <IconInstagram className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-serif text-[1.2rem]">אינסטגרם</span>
                <span className="text-muted" dir="ltr">
                  @{SITE.instagram}
                </span>
              </span>
            </a>
            <div className="rounded-[22px] bg-bg-alt p-5">
              <p className="font-serif text-[1.2rem]">איסוף ומשלוח</p>
              <p className="mt-1 text-[0.95rem] text-muted">{DELIVERY.pickup}</p>
              <p className="text-[0.95rem] text-muted">{DELIVERY.shipping}</p>
              <p className="mt-3 text-[0.95rem]">
                מייל:{" "}
                <a href={`mailto:${SITE.email}`} className="underline underline-offset-4" dir="ltr">
                  {SITE.email}
                </a>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
