"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { EVENT_TYPES, SITE, formatAmount, type Product } from "@/lib/site";
import { ENGRAVING_PRICE, canEngrave, colorsOf, isDesign, orderMin, unitPriceFor } from "@/lib/taxonomy";
import { IconWhatsApp } from "./Icons";

const field = "mt-1.5 block min-h-12 w-full rounded-2xl border border-line bg-surface px-4 text-[1rem] outline-none focus:border-accent";

/** בונה ההזמנה: צבע, כמות, תאריך, הקדשה, סה״כ ושליחה בוואטסאפ עם הודעה מוכנה */
export default function OrderBuilder({ product }: { product: Product }) {
  const colors = colorsOf(product);
  const design = isDesign(product);
  const book = canEngrave(product);
  const min = orderMin(product);

  const [color, setColor] = useState(colors.length === 1 ? colors[0] : "");
  const [qty, setQty] = useState(design ? 1 : product.minQty);
  const [date, setDate] = useState("");
  const [eventType, setEventType] = useState("");
  const [dedication, setDedication] = useState("");
  const [engrave, setEngrave] = useState(false);
  const [name, setName] = useState("");
  const pathname = usePathname();

  const unit = unitPriceFor(product, qty);
  const total = useMemo(() => {
    if (unit === null) return null;
    return (design ? unit : unit * qty) + (book && engrave ? ENGRAVING_PRICE : 0);
  }, [unit, qty, design, book, engrave]);

  const tooFew = !design && qty < min;
  const special = !design && !tooFew && qty < product.minQty;

  const message = useMemo(() => {
    const l = ["שלום MIALOR, אשמח להזמין:", "", `מוצר: ${product.name}`];
    if (!design) l.push(`כמות: ${qty} יחידות`);
    if (color) l.push(`צבע: ${color}`);
    if (eventType) l.push(`סוג האירוע: ${eventType}`);
    if (date) l.push(`תאריך האירוע: ${date.split("-").reverse().join("/")}`);
    if (dedication.trim()) l.push(`${design ? "פרטים לעיצוב" : "שם האירוע / הקדשה"}: ${dedication.trim()}`);
    if (book && engrave) l.push(`הטבעת שם האירוע: כן (₪${ENGRAVING_PRICE} להזמנה)`);
    if (total !== null) l.push(`סה״כ משוער: ${formatAmount(total)}`);
    if (name.trim()) l.push(`שם: ${name.trim()}`);
    l.push("", `https://mialorshop.com${pathname}`);
    return l.join("\n");
  }, [product.name, design, qty, color, eventType, date, dedication, book, engrave, total, name, pathname]);

  const href = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="rounded-[24px] border border-line bg-surface p-4 md:p-6">
      {colors.length > 1 && (
        <fieldset>
          <legend className="text-[0.95rem] font-medium">
            צבע{color && <span className="font-normal text-muted"> · {color}</span>}
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {colors.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={color === c} onClick={() => setColor(c)}>
                {c}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {!design && (
        <div className={colors.length > 1 ? "mt-5" : ""}>
          <label htmlFor="qty" className="text-[0.95rem] font-medium">
            כמות
          </label>
          <div className="mt-1.5 flex items-center gap-2">
            <button type="button" className="grid h-12 w-12 place-items-center rounded-full border border-line text-[1.3rem]" onClick={() => setQty((q) => Math.max(min, q - 1))} aria-label="הפחתה">
              −
            </button>
            <input
              id="qty"
              type="number"
              inputMode="numeric"
              min={min}
              value={qty}
              onChange={(e) => setQty(Math.max(0, Number(e.target.value) || 0))}
              className="h-12 w-24 rounded-2xl border border-line bg-bg text-center text-[1.1rem] tabular-nums outline-none focus:border-accent"
            />
            <button type="button" className="grid h-12 w-12 place-items-center rounded-full border border-line text-[1.3rem]" onClick={() => setQty((q) => q + 1)} aria-label="הוספה">
              +
            </button>
          </div>
          <p className={`mt-2 text-[0.88rem] ${tooFew ? "text-[#a3402f]" : "text-muted"}`} aria-live="polite">
            {tooFew
              ? `ההזמנה מ־${min} יחידות. לכמות קטנה יותר אין אפשרות הזמנה – תודה על ההבנה 🤍`
              : special
                ? `ב־${min}–${product.minQty - 1} יחידות המחיר ליחידה גבוה יותר. מ־${product.minQty} יחידות – מחיר רגיל.`
                : `מחיר כמות רגיל (מ־${product.minQty} יחידות).`}
          </p>
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-[0.95rem] font-medium">
          סוג האירוע
          <select value={eventType} onChange={(e) => setEventType(e.target.value)} className={field}>
            <option value="">בחירה</option>
            {EVENT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block text-[0.95rem] font-medium">
          תאריך האירוע
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
        </label>
      </div>

      <label className="mt-4 block text-[0.95rem] font-medium">
        {design ? "פרטים לעיצוב (שמות, תאריך, מקום)" : "שם האירוע או הקדשה"}
        <textarea
          value={dedication}
          onChange={(e) => setDedication(e.target.value)}
          rows={2}
          className={`${field} py-3`}
          placeholder={design ? "לדוגמה: נועה ואורי · 12.3 · אולמי..." : "לדוגמה: הפרשת החלה של נועה"}
        />
      </label>

      {book && (
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl bg-bg-alt/60 p-3.5 text-[0.95rem]">
          <input type="checkbox" checked={engrave} onChange={(e) => setEngrave(e.target.checked)} className="mt-1 h-5 w-5 accent-[#2a1f19]" />
          <span>
            <span className="font-medium">הטבעת שם האירוע על הכריכה</span>
            <span className="block text-muted">₪{ENGRAVING_PRICE} לכל ההזמנה, בלי קשר לכמות</span>
          </span>
        </label>
      )}

      <label className="mt-4 block text-[0.95rem] font-medium">
        השם שלך <span className="font-normal text-muted">(לא חובה)</span>
        <input value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
      </label>

      <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
        <div>
          <p className="text-[0.88rem] text-muted">{design ? "מחיר לעיצוב" : unit !== null ? `${formatAmount(unit)} ליחידה × ${qty}` : "סה״כ"}</p>
          <p className="font-serif text-[1.9rem] leading-tight tabular-nums">{total !== null && !tooFew ? formatAmount(total) : "—"}</p>
        </div>
        <p className="max-w-[45%] text-left text-[0.78rem] leading-snug text-muted">המחיר הסופי יאושר איתך בוואטסאפ לפני ההזמנה</p>
      </div>

      {tooFew ? (
        <span className="btn btn-wa mt-4 w-full cursor-not-allowed opacity-50" aria-disabled>
          <IconWhatsApp className="h-[18px] w-[18px]" />
          שליחת הזמנה בוואטסאפ
        </span>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-4 w-full text-[1.02rem]">
          <IconWhatsApp className="h-[18px] w-[18px]" />
          שליחת הזמנה בוואטסאפ
        </a>
      )}
      <p className="mt-2 text-center text-[0.8rem] text-muted">ההודעה נפתחת בוואטסאפ עם כל הפרטים – רק ללחוץ שליחה. אין תשלום באתר.</p>
    </div>
  );
}
