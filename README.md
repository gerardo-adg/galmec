# Galmec Engineering website

Single-page marketing site for Galmec Engineering, a Class A general engineering contractor (CA Lic. #1165442) in Sacramento, CA.

## What's here

- `index.html`: the whole site (HTML, CSS and JS in one file).
  - A scroll-driven 3D street cross-section built with three.js r128 from cdnjs: soil, base rock, forms and rebar, concrete curb and gutter, and asphalt.
  - Full-screen job photos behind each build step that crossfade as you scroll.
  - LocalBusiness / GeneralContractor and FAQPage JSON-LD schema, meta tags, Open Graph tags.
- `img/logo.png`: the logo, cut out with a transparent background.
- `img/photos/`: job photos in WebP (`-sm` versions are used on the service cards).
- `img/*.jpg`, `img/*_n.jpg`: color and normal-map textures for the 3D scene.
- `tools/generate-textures.py`: regenerates those textures (needs numpy, scipy, Pillow).

## Before launch

1. **Domain:** add `<link rel="canonical">`, `og:url` and `og:image` with absolute URLs, plus `url`, `logo` and `image` in the JSON-LD.
2. **Form:** the estimate form doesn't send anything yet. Connect it to a form service (Formspree, Netlify Forms, etc.) or a backend.
3. **Service-area cities:** confirm the city list with the client (it's in both the page and the JSON-LD).
4. **Photos:** the current photos are AI-generated placeholders. Swap in real job photos when available (same file names).
5. **Sitemap:** add `sitemap.xml` once the domain is known, and submit it in Google Search Console.

## Run locally

Any static server works, for example:

```
python3 -m http.server 8000
```
