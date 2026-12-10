import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });

  return [
    entry("/", 1),
    entry("/services", 0.9),
    entry("/pricing", 0.8),
    entry("/contact", 0.8),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.8)),
    ...areas.map((a) => entry(`/areas/${a.slug}`, 0.7)),
  ];
}
