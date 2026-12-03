# SEO and pre-rendering

`npm run build` = `vite build` (client) + `vite build --ssr` (server bundle) + `scripts/prerender.mjs`.

The script renders every route in `src/seo/routes.js` to static HTML with its own
`<head>` (title, description, canonical, Open Graph/Twitter, JSON-LD from
`src/seo/structuredData.js`), then writes `sitemap.xml` and `404.html`.
The client hydrates that markup (`hydrateRoot`) and `useRouteSeo` keeps the head
right on in-app navigation.

## Adding a page
1. Add a route + page component (`src/App.jsx`).
2. Add an entry to `ROUTES` in `src/seo/routes.js` (title, description, image, lastmod).
3. Add structured data in `structuredData.js` if it needs more than a breadcrumb.
Sitemap and HTML are generated on build.

## Gotchas
- Do not use `window`/`Date.now`/`Math.random` during render: it breaks hydration.
- `vite preview` serves the home HTML for `/pesatrack` (no slash); use `/pesatrack/`
  to test locally. Netlify serves the right file. Unknown URLs return 404.html.
- `public/_redirects` is intentionally absent (a catch-all rewrite would hide real 404s).
- Images: use WebP with explicit width/height; keep PNG/JPG originals for Open Graph.
