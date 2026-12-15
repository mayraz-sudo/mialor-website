import type { FaqItem } from "@/lib/site";

export default function FaqList({ items }: { items: FaqItem[] }) {
  const list = items.filter((f): f is { q: string; a: string } => Boolean(f.a));
  return (
    <ul className="space-y-2.5">
      {list.map((f) => (
        <li key={f.q}>
          <details className="group rounded-2xl bg-surface ring-1 ring-line/70 open:ring-accent/50">
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-serif text-[1.12rem] leading-snug md:text-[1.25rem] [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-bg-alt text-accent-strong transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="px-5 pb-5 text-[0.98rem] leading-relaxed text-muted">{f.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
