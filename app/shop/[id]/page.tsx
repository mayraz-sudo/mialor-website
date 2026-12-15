import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import BuyBox from "@/components/shop/BuyBox";
import BulkCta from "@/components/shop/BulkCta";
import TrackViewContent from "@/components/pixel/TrackViewContent";
import { LaunchBadge, LaunchNote, LaunchPrice } from "@/components/shop/Launch";
import { IconChevron } from "@/components/Icons";
import { CARE, SHOP, isUploadedImage, shopItemHref } from "@/lib/shop";
import { getItem, getVisibleItems } from "@/lib/catalog";
import { eventTwinOf, productHref } from "@/lib/site";

type Params = { params: Promise<{ id: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const item = await getItem((await params).id);
  if (!item) return {};
  return {
    title: `${item.name} | חנות מוצרים | MIALOR`,
    description: item.material ? item.description : `${item.description} ${SHOP.material}`,
    openGraph: { title: item.name, description: item.description, images: item.images.slice(0, 1) },
  };
}

const money = (n: number) => `₪${n.toLocaleString("he-IL")}`;

export default async function ShopItemPage({ params }: Params) {
  if (!SHOP.enabled) redirect("/products");
  const item = await getItem((await params).id);
  if (!item) notFound();
  const images = item.images;
  const eventTwin = eventTwinOf(item.id);
  const others = (await getVisibleItems()).filter((i) => i.id !== item.id).slice(0, 4);

  const facts = [
    { label: "חומר", value: item.material ?? "גבס איכותי, בעבודת יד" },
    ...(item.colors?.length ? [{ label: "צבעים", value: item.colors.join(", ") }] : []),
    ...(item.engraving ? [{ label: "הטבעה אישית", value: `אפשרית, בתוספת ₪${item.engraving.price}` }] : []),
    { label: "זמן הכנה ומשלוח", value: `${SHOP.leadTime}, כולל ההכנה והשילוח` },
    { label: "משלוח", value: `דואר ישראל לכל הארץ – ${money(SHOP.postPrice ?? 0)}${SHOP.freeShippingFrom ? `, חינם בהזמנה מ־${money(SHOP.freeShippingFrom)}` : ""}` },
    { label: "איסוף עצמי", value: "מחולון, בחינם ובתיאום מראש" },
  ];

  return (
    <>
      <TrackViewContent item={{ id: item.id, name: item.name, price: item.price }} />
      <section className="bg-bg">
        <div className="mx-auto max-w-[1180px] px-5 pt-5 pb-12 md:pt-8 md:pb-20">
          <nav aria-label="מיקום בעמוד" className="mb-5 text-[0.88rem] text-muted md:mb-8">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-ink">בית</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/shop" className="hover:text-ink">{SHOP.title}</Link>
              </li>
            </ol>
          </nav>

          <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
            <ProductGallery product={{ name: item.name, images }} square />

            <div>
              <p className="t-label">קנייה אישית · גם פריט אחד</p>
              <h1 className="mt-2 font-serif text-[1.9rem] leading-[1.2] text-balance md:text-[2.4rem]">{item.name}</h1>
              <p className="mt-3">
                <LaunchPrice item={item} large />
              </p>
              <LaunchNote item={item} />
              <span aria-hidden className="rule mt-5" />
              <p className="mt-5 text-[1.05rem] leading-[1.85] text-muted">{item.description}</p>

              <div className="mt-6">
                <BuyBox item={item} />
              </div>

              <div className="mt-5">
                <BulkCta itemName={item.name} eventHref={eventTwin ? productHref(eventTwin) : undefined} />
              </div>

              <dl className="mt-6 divide-y divide-line border-y border-line">
                {facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[8.5rem_1fr] gap-3 py-3 text-[0.97rem]">
                    <dt className="font-medium">{f.label}</dt>
                    <dd className="text-muted">{f.value}</dd>
                  </div>
                ))}
              </dl>

              {!item.material && <p className="mt-5 text-[0.92rem] leading-relaxed text-muted">{SHOP.handmadeNote}</p>}

              {!item.material && (
              <details className="group mt-5 rounded-[2px] border border-line bg-surface">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-medium [&::-webkit-details-marker]:hidden">
                  {CARE.title}
                  <IconChevron className="shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-4 pb-4 text-[0.95rem] leading-relaxed">
                  <ul className="space-y-2">
                    {CARE.items.map((c) => (
                      <li key={c.title}>
                        <span className="font-medium">{c.title}:</span> <span className="text-muted">{c.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
              )}
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section aria-labelledby="more-title" className="bg-bg-alt py-12 md:py-16">
          <div className="mx-auto max-w-[1180px] px-4 sm:px-5">
            <h2 id="more-title" className="t-h2 mb-8 text-center md:mb-10">עוד מהחנות</h2>
            <ul className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
              {others.map((o) => (
                <li key={o.id}>
                  <Link href={shopItemHref(o.id)} className="group block">
                    <div className="relative aspect-square overflow-hidden rounded-[2px] bg-surface">
                      <LaunchBadge item={o} />
                      {o.images[0] && (
                        <Image src={o.images[0]} unoptimized={isUploadedImage(o.images[0])} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                      )}
                    </div>
                    <p className="mt-3 leading-snug">{o.name}</p>
                    <p className="mt-1">
                      <LaunchPrice item={o} />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-center">
              <Link href="/shop" className="btn btn-secondary">לכל המוצרים בחנות</Link>
            </p>
          </div>
        </section>
      )}
    </>
  );
}
