import { SITE_NAME, DEFAULT_OG_IMAGE, absoluteUrl } from "./routes.js";

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/** Safe to embed inside <script type="application/ld+json">. */
export const jsonLdString = (data) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

/**
 * The SEO <head> tags for a route, as an HTML string (build time).
 * @param {import("./routes.js").SeoRoute} route
 * @param {object[]} [jsonLd] structured-data objects
 */
export function buildHead(route, jsonLd = []) {
  const canonical = absoluteUrl(route.path);
  const image = route.image ?? DEFAULT_OG_IMAGE;
  const ogType = route.ogType ?? "website";
  const robots = route.noindex ? "noindex, follow" : "index, follow";

  const lines = [
    `<title>${escapeAttr(route.title)}</title>`,
    `<meta name="description" content="${escapeAttr(route.description)}" />`,
    `<meta name="author" content="${SITE_NAME}" />`,
    `<meta name="robots" content="${robots}" />`,
  ];

  // A noindex page must not claim a canonical URL.
  if (!route.noindex) {
    lines.push(`<link rel="canonical" href="${canonical}" />`);
  }

  lines.push(
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
    `<meta property="og:image" content="${image.url}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(image.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
    `<meta name="twitter:image" content="${image.url}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(image.alt)}" />`,
  );

  for (const block of jsonLd) {
    lines.push(`<script type="application/ld+json">${jsonLdString(block)}</script>`);
  }

  return lines.map((l) => `    ${l}`).join("\n");
}

export const SEO_START = "<!--seo:start-->";
export const SEO_END = "<!--seo:end-->";
