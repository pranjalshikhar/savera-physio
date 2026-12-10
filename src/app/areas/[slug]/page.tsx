import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { og } from "@/lib/seo";
import { areas, getArea } from "@/lib/areas";
import { services } from "@/lib/services";
import { breadcrumbSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) return {};
  const title = `Physiotherapy at Home in ${a.name}, Pune`;
  return {
    title,
    description: `Qualified physiotherapists visit your home in ${a.name}, Pune. Back pain, post-surgery rehab, stroke recovery and elderly care. Book a visit.`,
    alternates: { canonical: `/areas/${a.slug}` },
    openGraph: og(title, `/areas/${a.slug}`),
  };
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();

  const nearby = areas.filter((x) => x.slug !== a.slug).slice(0, 6);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Areas", path: "/#areas" },
          { name: a.name, path: `/areas/${a.slug}` },
        ])}
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:py-20">
        <article className="space-y-10">
          <header className="space-y-4">
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Physiotherapy at home in {a.name}, Pune</h1>
            <p className="text-lg leading-relaxed text-muted">
              Our qualified physiotherapists visit homes in {a.name} for assessment and treatment. {a.note} No travel, no waiting rooms.
            </p>
          </header>
          <section>
            <h2 className="text-2xl font-bold">Care available in {a.name}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="block rounded-xl border border-line bg-white px-4 py-3 font-medium hover:border-teal">
                    {s.name} physiotherapy
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Other areas we cover</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {nearby.map((n) => (
                <li key={n.slug}>
                  <Link href={`/areas/${n.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-[#b7cdca] bg-white px-5 text-sm font-medium hover:border-teal">
                    {n.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 className="text-xl font-bold">Book a visit in {a.name}</h2>
          <p className="mb-5 mt-1 text-sm text-muted">We'll call you back to confirm the time.</p>
          <LeadForm source={`area-${a.slug}`} />
        </aside>
      </div>
      <Cta />
    </>
  );
}
