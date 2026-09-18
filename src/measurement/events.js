import ReactGA from "react-ga4";
import {
  ANALYTICS_EVENTS,
  ANALYTICS_PARAMS,
  isAnalyticsConfigured,
} from "./constants.js";
import { getAttributionEventParams } from "./utm.js";

function sendEvent(eventName, params = {}) {
  if (!isAnalyticsConfigured()) {
    return;
  }

  ReactGA.gtag("event", eventName, params);
}

/**
 * SPA route change — send page_view with path (and query when provided).
 * @param {string} pathWithSearch - e.g. "/pesatrack?utm_source=instagram"
 * @param {string} [title]
 */
export function trackPageView(pathWithSearch, title = document.title) {
  if (!isAnalyticsConfigured()) {
    return;
  }

  const pageLocation =
    typeof window !== "undefined"
      ? `${window.location.origin}${pathWithSearch.startsWith("/") ? pathWithSearch : `/${pathWithSearch}`}`
      : pathWithSearch;

  ReactGA.send({
    hitType: "pageview",
    page: pathWithSearch,
    title,
    location: pageLocation,
  });
}

export function trackPesaTrackPageView() {
  sendEvent(ANALYTICS_EVENTS.PESATRACK_PAGE_VIEW, {
    [ANALYTICS_PARAMS.PAGE]: "pesatrack",
    ...getAttributionEventParams(),
  });
}

/**
 * @param {{ store: string, product: string, page: string }} options
 */
export function trackStoreClick({ store, product, page }) {
  sendEvent(ANALYTICS_EVENTS.STORE_CLICK, {
    [ANALYTICS_PARAMS.STORE]: store,
    [ANALYTICS_PARAMS.PRODUCT]: product,
    [ANALYTICS_PARAMS.PAGE]: page,
    ...getAttributionEventParams(),
  });
}
