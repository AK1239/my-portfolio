import { SITE_URL, SITE_NAME, absoluteUrl } from "./routes.js";

/**
 * schema.org JSON-LD for each route. Only facts that are true and visible on
 * the page: no ratings, review counts, prices or install numbers.
 */

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/images/profile.png`,
  jobTitle: "Software Developer",
  sameAs: [
    "https://github.com/AK1239",
    "https://www.linkedin.com/in/akil-khatri-dev/",
    "https://x.com/_akil_khatri",
  ],
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Dar es Salaam" },
};

const author = { "@id": PERSON_ID };

/** Mobile apps described by their own page. */
const APPS = {
  "/pesatrack": {
    name: "PesaTrack",
    category: "FinanceApplication",
    os: "Android, iOS",
    installUrls: [
      "https://play.google.com/store/apps/details?id=com.akil.financetracker.finance_tracker",
      "https://apps.apple.com/tz/app/pesatrack/id6805447133",
    ],
  },
  "/ndotoni": {
    name: "Ndotoni",
    category: "LifestyleApplication",
    os: "Android, iOS",
    installUrls: [
      "https://play.google.com/store/apps/details?id=com.ndotoni.app",
      "https://apps.apple.com/tz/app/ndotoni/id6767931205",
    ],
  },
};

function breadcrumb(route) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: route.crumb ?? route.title.split(" | ")[0], item: absoluteUrl(route.path) },
    ],
  };
}

function mobileApp(route, app) {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: app.name,
    description: route.description,
    url: absoluteUrl(route.path),
    applicationCategory: app.category,
    operatingSystem: app.os,
    image: route.image?.url,
    author,
    sameAs: app.installUrls,
  };
}

export function structuredDataFor(route) {
  if (route.noindex) return [];

  if (route.path === "/") {
    return [
      { "@context": "https://schema.org", ...person },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: `${SITE_NAME}, Software Developer`,
        publisher: author,
      },
    ];
  }

  if (route.article) {
    return [
      breadcrumb(route),
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: route.title,
        description: route.description,
        url: absoluteUrl(route.path),
        mainEntityOfPage: absoluteUrl(route.path),
        image: route.image?.url,
        datePublished: route.article.published,
        dateModified: route.lastmod,
        author,
        publisher: author,
      },
    ];
  }

  const app = APPS[route.path];
  if (app) return [breadcrumb(route), mobileApp(route, app)];

  if (route.path === "/intelyflow") {
    return [
      breadcrumb(route),
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "IntelyFlow",
        description: route.description,
        url: absoluteUrl(route.path),
        applicationCategory: "BusinessApplication",
        image: route.image?.url,
        author,
      },
    ];
  }

  return [breadcrumb(route)];
}

export { SITE_URL, SITE_NAME, absoluteUrl };
