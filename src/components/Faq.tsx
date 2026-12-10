import { faqs } from "@/lib/faqs";

// Native <details> keeps this a server component and fully crawlable.
export function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-[#b7cdca] border-y border-[#b7cdca]">
      {items.map((f) => (
        <details key={f.q} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="text-2xl text-teal group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-2xl pb-5 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
