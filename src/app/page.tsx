import Link from "next/link";
import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { faqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/schema";
import { prices } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Physiotherapy at Home in Pune | Book a Qualified Physiotherapist" },
  description:
    "Book a qualified physiotherapist to visit your home in Pune. Back pain, post-surgery rehab, stroke recovery, sports injury and elderly care. One-to-one sessions, clear pricing.",
  alternates: { canonical: "/" },
};

const steps = [
  { t: "Book", d: "Call or send the form. We confirm a time that suits you." },
  { t: "Assessment", d: "Your therapist reviews your history, reports and movement at home." },
  { t: "Treatment", d: "Hands-on therapy and guided exercises built around your goals." },
  { t: "Progress", d: "A home exercise plan and regular reviews so gains stick." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />

      {/* Hero */}
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-20">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#8fd3cc]">Physiotherapy at home · Pune</p>
            <h1 className="text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
              Recover at home, with a physiotherapist who comes to you.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[#c5dad8]">
              A qualified therapist visits, assesses the problem and builds a recovery plan around your day. No travel, no waiting rooms, one-to-one attention.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex min-h-13 items-center rounded-full bg-sun px-7 font-semibold text-ink">
                Book a home visit
              </Link>
              <Link href="/pricing" className="inline-flex min-h-13 items-center rounded-full border-[1.5px] border-[#8fd3cc] px-7 font-semibold">
                See pricing
              </Link>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-ink sm:p-8">
            <h2 className="text-2xl font-bold">Request a home visit</h2>
            <p className="mb-5 mt-1 text-sm leading-relaxed text-muted">
              Tell us what's going on. We'll call you back to confirm the time and therapist.
            </p>
            <LeadForm source="home-hero" />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-sun text-sm font-semibold text-ink">
        <ul className="mx-auto grid max-w-6xl gap-2 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <li>BPT / MPT qualified therapists</li>
          <li>Full assessment at the first visit</li>
          <li>One-to-one sessions at home</li>
          <li>Clear pricing, no hidden charges</li>
        </ul>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24" aria-labelledby="services-h">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal">What we treat</p>
        <h2 id="services-h" className="mt-2 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
          Home physiotherapy for every stage of recovery
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
          From a stiff back to rehab after a stroke, each plan starts with a proper assessment, not a template.
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="flex h-full flex-col gap-2 rounded-2xl border border-line bg-white p-6 transition hover:border-teal hover:shadow-md"
              >
                <span className="font-display font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-bold">{s.name}</h3>
                <p className="text-sm leading-relaxed text-muted">{s.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section className="bg-tint" aria-labelledby="how-h">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 id="how-h" className="max-w-xl text-3xl font-bold leading-tight sm:text-4xl">Four steps from call to recovery</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className="space-y-2">
                <span className="flex size-12 items-center justify-center rounded-full bg-teal font-display text-xl font-bold text-white">{i + 1}</span>
                <h3 className="text-xl font-bold">{s.t}</h3>
                <p className="leading-relaxed text-[#33505a]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24" aria-labelledby="price-h">
        <h2 id="price-h" className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">Pay per visit, or save with a pack</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {prices.map((p) => (
            <li key={p.name} className={`flex flex-col gap-3 rounded-2xl p-7 ${p.highlight ? "bg-teal text-white" : "border border-line bg-white"}`}>
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="font-display text-3xl font-bold">{p.price}</p>
              <p className={`leading-relaxed ${p.highlight ? "text-[#ddefec]" : "text-muted"}`}>{p.blurb}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/pricing" className="font-semibold text-teal underline underline-offset-4">Full pricing details</Link>
        </p>
      </section>

      {/* Areas */}
      <section id="areas" className="bg-tint" aria-labelledby="areas-h">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="areas-h" className="text-3xl font-bold">We visit across Pune</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-[#b7cdca] bg-white px-5 text-sm font-medium hover:border-teal">
                  {a.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_2fr] lg:py-24" aria-labelledby="faq-h">
        <div className="space-y-3">
          <h2 id="faq-h" className="text-3xl font-bold leading-tight sm:text-4xl">Questions, answered</h2>
          <p className="text-muted">Can't find yours? <Link href="/contact" className="font-semibold text-teal underline">Contact us</Link>.</p>
        </div>
        <Faq />
      </section>

      <Cta />
    </>
  );
}
