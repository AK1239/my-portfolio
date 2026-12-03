/**
 * Single source of truth for per-route SEO. Used by:
 *  - scripts/prerender.mjs  (writes the static <head> and sitemap at build time)
 *  - useRouteSeo            (keeps the head correct on client-side navigation)
 *
 * Plain ESM with no imports from the React app, so Node can load it directly.
 */

export const SITE_URL = "https://akilkhatri.com";
export const SITE_NAME = "Akil Khatri";

/** Default social image (absolute URL: crawlers and unfurlers need one). */
export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/images/profile.png`,
  alt: "Akil Khatri, software developer",
};

/**
 * @typedef {Object} SeoRoute
 * @property {string} path            URL path, no trailing slash except "/"
 * @property {string} title           <title> and og:title
 * @property {string} description     meta description / og:description (≤ ~160 chars)
 * @property {{url: string, alt: string}} [image]
 * @property {"website"|"article"} [ogType]
 * @property {boolean} [noindex]      keep out of search results and the sitemap
 * @property {string} [lastmod]       ISO date (YYYY-MM-DD) of the last meaningful content change
 * @property {number} [priority]      sitemap priority
 */

/** @type {SeoRoute[]} */
export const ROUTES = [
  {
    path: "/",
    title: "Akil Khatri | Full Stack Software Developer",
    description:
      "Akil Khatri is a software developer in Tanzania building web and mobile apps with React, Express and Flutter. See PesaTrack, Ndotoni, IntelyFlow and more.",
    lastmod: "2026-12-03",
    priority: 1.0,
  },
  {
    path: "/pesatrack",
    title: "PesaTrack | Private Expense Tracker for Android & iOS",
    description:
      "PesaTrack is a private, offline-first expense tracker: budgets, multiple accounts, reports and CSV/JSON export. No account, no cloud, no ads.",
    image: {
      url: `${SITE_URL}/images/pesatrack.png`,
      alt: "PesaTrack app preview",
    },
    lastmod: "2026-12-03",
    priority: 0.9,
  },
  {
    path: "/case-studies/pesatrack",
    title: "PesaTrack Case Study: Building a Private, Offline Expense Tracker",
    crumb: "PesaTrack case study",
    description:
      "How I designed and built PesaTrack, a no-account, local-first expense tracker for Android and iOS with Flutter, Riverpod and Hive.",
    image: {
      url: `${SITE_URL}/images/pesatrack.png`,
      alt: "PesaTrack app preview",
    },
    ogType: "article",
    article: { published: "2026-12-03" },
    lastmod: "2026-12-03",
    priority: 0.8,
  },
  {
    path: "/ndotoni",
    title: "Ndotoni | Find Rental Homes in Tanzania",
    description:
      "Ndotoni is a mobile-first property rental platform for Tanzania: browse verified rentals on a map and contact landlords directly.",
    image: {
      url: `${SITE_URL}/images/ndotoni.jpg`,
      alt: "Ndotoni app preview",
    },
    lastmod: "2026-12-03",
    priority: 0.7,
  },
  {
    path: "/intelyflow",
    title: "IntelyFlow | Business Management Platform",
    description:
      "IntelyFlow brings sales, inventory, customers, finances, operations and logistics into one platform for retail, wholesale and transport businesses.",
    image: {
      url: `${SITE_URL}/images/intelyflow.png`,
      alt: "IntelyFlow platform preview",
    },
    lastmod: "2026-12-03",
    priority: 0.7,
  },
  {
    // Rendered for any unknown URL by the host as 404.html. Never indexed.
    path: "/404",
    title: "Page not found | Akil Khatri",
    description: "This page does not exist.",
    noindex: true,
  },
];

export const findRoute = (pathname) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return ROUTES.find((r) => r.path === clean);
};

/**
 * Public URL of a route. Non-root paths end in "/" because that is the URL the
 * host serves (it redirects /pesatrack to /pesatrack/), so canonicals, the
 * sitemap and structured data must all use the same form.
 */
export const absoluteUrl = (path) => `${SITE_URL}${path === "/" || path.endsWith("/") ? path : `${path}/`}`;
