# Savera Physio – home physiotherapy website (Pune)

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · statically generated.

## Run

```bash
npm install
cp .env.example .env.local   # then fill in your real details
npm run dev                  # http://localhost:3000
npm run build                # static site in ./out
```

## Deploy to GitHub Pages

The site is a static export (`output: "export"`), so it needs no server.

1. Create a GitHub repo (e.g. `savera-physio`) and push this project to `main`.
2. Repo **Settings > Pages > Source: GitHub Actions**.
3. Repo **Settings > Secrets and variables > Actions > Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` = `https://<username>.github.io/<repo>` (or your custom domain)
   - `NEXT_PUBLIC_BASE_PATH` = `/<repo>` (leave empty for a `<username>.github.io` repo or custom domain)
   - `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_ADDRESS`
   - `NEXT_PUBLIC_WHATSAPP` (e.g. `919876543210`) and/or `NEXT_PUBLIC_LEAD_ENDPOINT` (Formspree / Web3Forms / webhook URL)
4. Push. `.github/workflows/deploy.yml` builds and publishes automatically.

Enquiry form without a server: with `NEXT_PUBLIC_LEAD_ENDPOINT` it POSTs JSON there; otherwise it opens WhatsApp with a prefilled message; otherwise an email draft.

For best SEO use a custom domain (or a `<username>.github.io` repo): `robots.txt` and `sitemap.xml` only count at a domain root, which a project sub-path is not.

## Before you launch

1. Rename the brand and replace the `₹ [YOUR PRICE]` placeholders and visiting hours in `src/lib/site.ts`.
2. Submit `sitemap.xml` in Google Search Console and claim a Google Business Profile.

## SEO built in

- Server-rendered/static HTML for every page (crawlable without JavaScript)
- Unique `<title>`, meta description, canonical and Open Graph per page; generated OG image
- JSON-LD: `Physiotherapy` business (with `areaServed`), `FAQPage`, `Service`, `BreadcrumbList`
- `sitemap.xml` and `robots.txt` generated from the data files
- 8 service pages and 14 Pune area pages, internally linked from header, footer and body
- One `<h1>` per page, semantic landmarks, skip link, `lang="en-IN"`
- Self-hosted variable fonts via Fontsource (no third-party requests, no render-blocking external CSS)

## Content

Edit `src/lib/services.ts`, `src/lib/areas.ts` and `src/lib/faqs.ts` – pages, sitemap, footer and schema update automatically. Area pages share a template, so add genuinely local detail (landmarks, travel times, local testimonials) to `areas.ts` to keep them from reading as duplicates.

## Responsive

Mobile-first Tailwind layouts; collapsing mobile menu; 44px+ touch targets; built for breakpoints at `sm` 640, `md` 768, `lg` 1024.
