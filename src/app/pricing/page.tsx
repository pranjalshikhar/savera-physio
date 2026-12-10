import Link from "next/link";
import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { prices } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Home Physiotherapy Pricing in Pune",
  description: "Transparent pricing for physiotherapy at home in Pune. Pay per visit or save with a 7 or 14 session pack.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">Home physiotherapy pricing in Pune</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Pay per visit, or save with a pack. The full cost is shared before you confirm, with no hidden charges.
        </p>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {prices.map((p) => (
            <li key={p.name} className={`flex flex-col gap-3 rounded-2xl p-7 ${p.highlight ? "bg-teal text-white" : "border border-line bg-white"}`}>
              <h2 className="text-xl font-bold">{p.name}</h2>
              <p className="font-display text-3xl font-bold">{p.price}</p>
              <p className={`leading-relaxed ${p.highlight ? "text-[#ddefec]" : "text-muted"}`}>{p.blurb}</p>
              <Link
                href="/contact"
                className={`mt-auto inline-flex min-h-12 items-center justify-center rounded-full font-semibold ${p.highlight ? "bg-white text-teal-dark" : "border-[1.5px] border-teal text-teal"}`}
              >
                Book now
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          Final cost depends on the condition and number of visits. Online consultation is also available.
        </p>
      </div>
      <Cta />
    </>
  );
}
