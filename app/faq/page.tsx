import type { Metadata } from "next";
import FaqList from "@/components/FaqList";
import { OrderTerms, PageHero } from "@/components/ui";
import { FAQ } from "@/lib/site";

export const metadata: Metadata = {
  title: "שאלות נפוצות | MIALOR",
  description: "איך מזמינים, כמות מינימלית, זמני הכנה, התאמה אישית ומחירים – תשובות לשאלות הנפוצות על המארזים, ההזמנות והברכונים של MIALOR.",
};

export default function FaqPage() {
  const items = FAQ.filter((f): f is { q: string; a: string } => Boolean(f.a));

  // נתונים מובנים לגוגל (FAQ rich results)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="יש שאלה?" title="שאלות נפוצות" text="ריכזנו כאן את מה שהכי שואלים אותנו. לא מצאתן תשובה? כתבו לנו בוואטסאפ." crumbs={[{ label: "בית", href: "/" }]} />
      <section className="bg-bg">
        <div className="mx-auto max-w-[760px] px-4 py-10 sm:px-5 md:py-16">
          <FaqList items={items} />
          <div className="mt-10">
            <OrderTerms compact />
          </div>
        </div>
      </section>
    </>
  );
}
