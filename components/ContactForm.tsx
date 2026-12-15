"use client";

import { useState } from "react";
import { EVENT_TYPES, SITE } from "@/lib/site";
import { IconWhatsApp } from "./Icons";

const field = "mt-1.5 block min-h-12 w-full rounded-2xl border border-line bg-surface px-4 text-[1rem] outline-none focus:border-accent";

/** טופס פנייה – נפתח בוואטסאפ עם הודעה מוכנה (בלי שמירה בשרת) */
export default function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", eventType: "", date: "", qty: "", msg: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const l = ["שלום MIALOR, אשמח לפרטים על מתנות לאירוע:", ""];
    if (f.name) l.push(`שם: ${f.name}`);
    if (f.phone) l.push(`טלפון: ${f.phone}`);
    if (f.eventType) l.push(`סוג האירוע: ${f.eventType}`);
    if (f.date) l.push(`תאריך: ${f.date.split("-").reverse().join("/")}`);
    if (f.qty) l.push(`כמות משוערת: ${f.qty}`);
    if (f.msg) l.push(`הודעה: ${f.msg}`);
    window.open(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(l.join("\n"))}`, "_blank", "noopener");
  };

  return (
    <form onSubmit={send} className="rounded-[24px] border border-line bg-surface p-5 md:p-7">
      <p className="font-serif text-[1.5rem]">ספרו לנו על האירוע</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-[0.95rem] font-medium">
          שם
          <input required value={f.name} onChange={set("name")} className={field} autoComplete="name" />
        </label>
        <label className="block text-[0.95rem] font-medium">
          טלפון
          <input value={f.phone} onChange={set("phone")} className={field} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" />
        </label>
        <label className="block text-[0.95rem] font-medium">
          סוג האירוע
          <select value={f.eventType} onChange={set("eventType")} className={field}>
            <option value="">בחירה</option>
            {EVENT_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block text-[0.95rem] font-medium">
          תאריך האירוע
          <input type="date" value={f.date} onChange={set("date")} className={field} />
        </label>
      </div>
      <label className="mt-4 block text-[0.95rem] font-medium">
        כמות משוערת
        <input value={f.qty} onChange={set("qty")} className={field} inputMode="numeric" placeholder="לדוגמה: 40" />
      </label>
      <label className="mt-4 block text-[0.95rem] font-medium">
        הודעה
        <textarea value={f.msg} onChange={set("msg")} rows={3} className={`${field} py-3`} placeholder="איזה מארז מעניין אתכן? יש רעיון להתאמה אישית?" />
      </label>
      <button type="submit" className="btn btn-wa mt-5 w-full">
        <IconWhatsApp className="h-[18px] w-[18px]" />
        שליחה בוואטסאפ
      </button>
    </form>
  );
}
