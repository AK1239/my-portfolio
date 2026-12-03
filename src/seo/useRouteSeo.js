import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_OG_IMAGE, absoluteUrl, findRoute } from "./routes.js";

function setMeta(selector, attr, key, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

/**
 * Keeps <title>, description, canonical and social tags in step with the route
 * after client-side navigation. First loads already have the right tags,
 * written into the HTML at build time by scripts/prerender.mjs.
 */
export default function useRouteSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const route = findRoute(pathname);
    if (!route) return;

    const image = route.image ?? DEFAULT_OG_IMAGE;
    document.title = route.title;
    setMeta('meta[name="description"]', "name", "description", route.description);
    setMeta('meta[name="robots"]', "name", "robots", route.noindex ? "noindex, follow" : "index, follow");
    setMeta('meta[property="og:title"]', "property", "og:title", route.title);
    setMeta('meta[property="og:description"]', "property", "og:description", route.description);
    setMeta('meta[property="og:url"]', "property", "og:url", absoluteUrl(route.path));
    setMeta('meta[property="og:image"]', "property", "og:image", image.url);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", route.title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", route.description);
    setMeta('meta[name="twitter:image"]', "name", "twitter:image", image.url);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (route.noindex) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", absoluteUrl(route.path));
    }
  }, [pathname]);
}
