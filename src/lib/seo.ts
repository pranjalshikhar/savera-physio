import { site } from "./site";

// Absolute URL (includes the GitHub Pages base path when used).
export const ogImage = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name} – ${site.tagline}` };

export const og = (title: string, path: string) => ({
  type: "website" as const,
  locale: "en_IN",
  siteName: site.name,
  title,
  url: path,
  images: [ogImage],
});
