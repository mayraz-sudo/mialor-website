"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOGO, whatsappLink } from "@/lib/site";
import { CATS, EVENTS, catHref, eventHref } from "@/lib/taxonomy";
import { IconClose, IconMenu, IconWhatsApp } from "./Icons";

const PAGES = [
  { label: "כל המארזים", href: "/products" },
  { label: "אודות", href: "/about" },
  { label: "שאלות נפוצות", href: "/faq" },
  { label: "יצירת קשר", href: "/contact" },
];

function Dropdown({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  return (
    <li className="group relative">
      <button type="button" className="flex min-h-11 items-center gap-1 px-3 text-[0.95rem] hover:text-accent-strong" aria-haspopup="true">
        {label}
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div className="invisible absolute right-0 top-full z-50 min-w-[230px] translate-y-1 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <ul className="rounded-2xl border border-line bg-surface p-2 shadow-[0_20px_50px_-25px_rgba(42,31,25,0.45)]">
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} className="block rounded-xl px-3 py-2.5 text-[0.95rem] hover:bg-bg-alt">
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const events = EVENTS.map((e) => ({ label: e.title, href: eventHref(e.slug) }));
  const cats = CATS.map((c) => ({ label: c.title, href: catHref(c.slug) }));

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/90 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-[1240px] grid-cols-[1fr_auto_1fr] items-center px-3 md:h-[74px] md:px-6 lg:flex lg:justify-between">
        {/* נייד: תפריט */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="grid h-11 w-11 place-items-center justify-self-start rounded-full hover:bg-bg-alt lg:hidden"
          aria-label="פתיחת תפריט"
          aria-expanded={open}
        >
          <IconMenu className="h-6 w-6" />
        </button>

        <Link href="/" className="flex items-center gap-2.5 justify-self-center" aria-label="MIALOR – לדף הבית">
          <Image src={LOGO.mark.src} alt="" width={LOGO.mark.width} height={LOGO.mark.height} className="h-8 w-auto md:h-9" priority />
          <span className="font-serif text-[1.45rem] tracking-[0.22em] md:text-[1.6rem]" lang="en">
            MIALOR
          </span>
        </Link>

        <nav aria-label="ראשי" className="hidden lg:block">
          <ul className="flex items-center">
            <Dropdown label="לפי אירוע" items={events} />
            <Dropdown label="לפי מוצר" items={cats} />
            {PAGES.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="flex min-h-11 items-center px-3 text-[0.95rem] hover:text-accent-strong" aria-current={pathname === p.href ? "page" : undefined}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="grid h-11 w-11 place-items-center justify-self-end rounded-full text-[#1f7a4d] hover:bg-bg-alt lg:flex lg:h-11 lg:w-auto lg:gap-2 lg:bg-ink lg:px-5 lg:text-[0.92rem] lg:text-bg lg:hover:bg-ink-hover"
          aria-label="וואטסאפ"
        >
          <IconWhatsApp className="h-[21px] w-[21px] lg:h-[17px] lg:w-[17px]" />
          <span className="hidden lg:inline">דברו איתנו</span>
        </a>
      </div>

      {/* מגירת תפריט לנייד */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="תפריט">
          <button type="button" className="absolute inset-0 bg-deep/50" aria-label="סגירת תפריט" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-[88%] max-w-[380px] flex-col overflow-y-auto bg-bg shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-line px-4">
              <span className="font-serif text-[1.35rem] tracking-[0.2em]" lang="en">
                MIALOR
              </span>
              <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-bg-alt" aria-label="סגירה">
                <IconClose className="h-6 w-6" />
              </button>
            </div>
            <div className="flex-1 px-5 py-5">
              <p className="t-label">מארזים לפי אירוע</p>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {events.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href} className="flex min-h-12 items-center justify-center rounded-2xl border border-line bg-surface px-2 text-center text-[0.95rem]">
                      {e.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="t-label mt-7">מארזים לפי מוצר</p>
              <ul className="mt-2 divide-y divide-line">
                {cats.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="flex min-h-12 items-center justify-between text-[1.02rem]">
                      {c.label}
                      <span aria-hidden className="text-accent">‹</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-6 divide-y divide-line border-t border-line">
                {PAGES.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="flex min-h-12 items-center font-serif text-[1.2rem]">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-line p-4">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full">
                <IconWhatsApp className="h-[18px] w-[18px]" />
                שליחת הודעה בוואטסאפ
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
