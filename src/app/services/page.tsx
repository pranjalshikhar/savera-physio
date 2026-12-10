import Link from "next/link";
import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/lib/services";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Home Physiotherapy Services in Pune",
  description:
    "Orthopaedic, neurological, post-surgery, sports, elderly, paediatric, women's health and cardiac physiotherapy at home in Pune.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">Home physiotherapy services in Pune</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Choose the kind of care you need. Every plan starts with an assessment by a qualified physiotherapist.
        </p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="block h-full rounded-2xl border border-line bg-white p-7 transition hover:border-teal hover:shadow-md">
                <h2 className="text-2xl font-bold">{s.name} physiotherapy</h2>
                <p className="mt-2 leading-relaxed text-muted">{s.summary}</p>
                <span className="mt-4 inline-block font-semibold text-teal">Learn more →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Cta />
    </>
  );
}
