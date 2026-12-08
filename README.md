# Galmec Engineering: Astro website

Concrete-first marketing site for Galmec Engineering (CA Class A Lic. #1165442), built with [Astro](https://astro.build). Static output, no framework JavaScript, and images optimized at build time.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

Requires Node 18.20+ (Node 20 or 22 recommended).

## Pages (26)

| Path | What it is |
|---|---|
| `/` | Home: hero, trust strip, service slider, recent work, process, credentials, service areas, FAQ, estimate form |
| `/services/` | Services overview |
| `/concrete-driveways-sacramento/` and 7 more | One page per service, generated from `src/data/site.ts` |
| `/areas/` and `/areas/<city>-ca/` | Service-area index plus 10 city pages |
| `/our-work/` | Project gallery with lightbox |
| `/about/`, `/contact/`, `/thank-you/`, `/404` | Supporting pages |

## Where to edit

Nearly all content lives in **`src/data/site.ts`**: business info, services (with page copy, includes and FAQs), cities, real job photos, FAQs and process steps. Add a service or city there and its page and links build automatically.

- Photos: `src/assets/work/` holds real Galmec jobs. `src/assets/photos/` holds AI-generated placeholders; replace them with real photos when available.
- Styles: `src/styles/global.css` (colors, type, buttons); components carry their own scoped styles.

## SEO built in

- A unique title, meta description and canonical URL on every page, plus Open Graph and Twitter tags
- JSON-LD on every page: `GeneralContractor` (license, service area, offer catalog), plus `Service`, `BreadcrumbList` and `FAQPage` where relevant
- `sitemap-index.xml` via `@astrojs/sitemap`, and `robots.txt`
- Responsive WebP images with width and height set, lazy loading below the fold, and self-hosted fonts (no Google Fonts request)

## Before launch

1. **Domain:** set `SITE` in `astro.config.mjs` (or the `SITE_URL` env var), and update the sitemap line in `public/robots.txt`. `www.galmecengineering.com` is a placeholder.
2. **Form:** the estimate form is set up for Netlify Forms (`data-netlify`, honeypot, AJAX submit). On another host, point the form at a form service such as Formspree and update the `fetch` in `src/components/EstimateForm.astro`.
3. **Cities:** confirm the city list with the client. City pages share a template, so adding a real local project or photo to each makes them stronger.
4. **Photos:** swap the AI placeholders for real job photos.
5. **Google:** submit the sitemap in Search Console, and link the site from the Google Business Profile.

## Deploy

The output is fully static: drag `dist/` into Netlify, or connect the repo on Netlify, Vercel or Cloudflare Pages with build command `npm run build` and publish directory `dist`.

`scripts/relativize.mjs` is only used to make a browsable preview copy (`PREVIEW=1 npm run build -- --outDir preview && node scripts/relativize.mjs preview`). The real deploy doesn't need it.
