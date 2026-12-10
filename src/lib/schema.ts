import { site } from "./site";
import { areas } from "./areas";
import type { Service } from "./services";

const abs = (path: string) => `${site.url}${path}`;

export const businessSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Physiotherapy",
  "@id": abs("/#business"),
  name: site.name,
  url: site.url,
  description: site.description,
  telephone: site.phone,
  email: site.email,
  image: abs("/og.png"),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  areaServed: areas.map((a) => ({ "@type": "Place", name: `${a.name}, Pune` })),
  medicalSpecialty: "Physiotherapy",
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
});

export const serviceSchema = (s: Service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  description: s.summary,
  serviceType: s.name + " physiotherapy",
  url: abs(`/services/${s.slug}`),
  provider: { "@id": abs("/#business") },
  areaServed: { "@type": "City", name: "Pune" },
});

export const breadcrumbSchema = (trail: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: abs(t.path),
  })),
});
