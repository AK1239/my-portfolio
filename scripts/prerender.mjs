/**
 * Build-time pre-rendering. Runs after `vite build` and `vite build --ssr`.
 *
 * For every route in src/seo/routes.js it writes a real HTML file containing the
 * rendered page and that route's own <head> (title, description, canonical,
 * Open Graph, structured data). It also writes sitemap.xml and 404.html.
 *
 * Why: the site is a React SPA. Without this, every URL serves the same empty
 * shell with the homepage's title, so search engines and link previews cannot
 * tell the pages apart.
 */
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROUTES, SITE_URL } from "../src/seo/routes.js";
import { buildHead, SEO_START, SEO_END } from "../src/seo/head.js";
import { structuredDataFor } from "../src/seo/structuredData.js";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const template = await readFile(path.join(dist, "index.html"), "utf8");
if (!template.includes(SEO_START) || !template.includes(SEO_END)) {
  throw new Error("index.html is missing the <!--seo:start--> / <!--seo:end--> markers");
}
if (!template.includes('<div id="root"></div>')) {
  throw new Error('index.html is missing <div id="root"></div>');
}

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const outFileFor = (routePath) => {
  if (routePath === "/") return path.join(dist, "index.html");
  if (routePath === "/404") return path.join(dist, "404.html");
  return path.join(dist, routePath.slice(1), "index.html");
};

for (const route of ROUTES) {
  // The 404 page is rendered at an unmatched URL so the NotFound route shows.
  const renderUrl = route.path === "/404" ? "/this-page-does-not-exist" : route.path;
  const rendered = render(renderUrl);

  // React 19 emits image <link rel="preload"> tags inline at the start of the
  // markup. The client does not expect them inside #root (that is a hydration
  // mismatch), and they belong in <head> anyway: hoist them there.
  const preloads = [];
  const appHtml = rendered.replace(/<link rel="preload"[^>]*\/>/g, (tag) => {
    preloads.push(`    ${tag}`);
    return "";
  });

  const head =
    buildHead(route, structuredDataFor(route)) +
    (preloads.length ? `\n${preloads.join("\n")}` : "");
  const before = template.slice(0, template.indexOf(SEO_START));
  const after = template.slice(template.indexOf(SEO_END) + SEO_END.length);
  const html = (before + head.trimStart() + after).replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );

  const file = outFileFor(route.path);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${route.path.padEnd(28)} -> ${path.relative(root, file)}`);
}

const urls = ROUTES.filter((r) => !r.noindex)
  .map(
    (r) =>
      `  <url>\n    <loc>${SITE_URL}${r.path === "/" ? "/" : r.path}</loc>\n` +
      (r.lastmod ? `    <lastmod>${r.lastmod}</lastmod>\n` : "") +
      (r.priority != null ? `    <priority>${r.priority.toFixed(1)}</priority>\n` : "") +
      `  </url>`
  )
  .join("\n");

await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
console.log("wrote sitemap.xml");

await rm(ssrDir, { recursive: true, force: true });
