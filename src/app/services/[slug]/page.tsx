import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { og } from "@/lib/seo";
import { getService, services } from "@/lib/services";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: `${s.summary} ${s.name} physiotherapy at home in Pune by qualified therapists. Book a visit.`,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: og(s.title, `/services/${s.slug}`),
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const others = services.filter((x) => x.slug !== s.slug).slice(0, 4);

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: s.name, path: `/services/${s.slug}` },
        ])}
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:py-20">
        <article className="space-y-10">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="underline">Home</Link> / <Link href="/services" className="underline">Services</Link> / {s.name}
          </nav>
          <header className="space-y-4">
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">{s.title}</h1>
            <p className="text-lg leading-relaxed text-muted">{s.intro}</p>
          </header>

          <section>
            <h2 className="text-2xl font-bold">Conditions we help with</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {s.conditions.map((c) => (
                <li key={c} className="rounded-xl border border-line bg-white px-4 py-3 font-medium">{c}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold">How your sessions work</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed text-muted marker:font-bold marker:text-teal">
              {s.approach.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold">Related services</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/services/${o.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-[#b7cdca] bg-white px-5 text-sm font-medium hover:border-teal">
                    {o.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 className="text-xl font-bold">Book a home visit</h2>
          <p className="mb-5 mt-1 text-sm text-muted">We'll call you back to confirm the time.</p>
          <LeadForm defaultNeed={undefined} source={`service-${s.slug}`} />
        </aside>
      </div>
      <Cta />
    </>
  );
}
