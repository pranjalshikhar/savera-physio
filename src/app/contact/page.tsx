import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { breadcrumbSchema } from "@/lib/schema";
import { phoneDisplay, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Physiotherapist at Home in Pune",
  description: "Request a home physiotherapy visit in Pune. Call us or send the form and we'll confirm a time and therapist.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Book a home physiotherapy visit</h1>
          <p className="text-lg leading-relaxed text-muted">
            Call us or send the form. We'll match you with a therapist and confirm a time that suits you.
          </p>
          <dl className="space-y-4">
            <div>
              <dt className="font-semibold">Phone</dt>
              <dd><a href={`tel:${site.phone}`} className="text-teal underline">{phoneDisplay}</a></dd>
            </div>
            <div>
              <dt className="font-semibold">Email</dt>
              <dd><a href={`mailto:${site.email}`} className="text-teal underline">{site.email}</a></dd>
            </div>
            <div>
              <dt className="font-semibold">Address</dt>
              <dd className="text-muted">{site.address}</dd>
            </div>
            <div>
              <dt className="font-semibold">Visiting hours</dt>
              <dd className="text-muted">{site.hours}</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-5 text-2xl font-bold">Request a call back</h2>
          <LeadForm source="contact" />
        </div>
      </div>
    </>
  );
}
