import ReactGA from "react-ga4";
import {
  ANALYTICS_EVENTS,
  ANALYTICS_PARAMS,
  isAnalyticsConfigured,
  PRODUCTS,
} from "./constants.js";
import { getAttributionEventParams } from "./utm.js";

function sendEvent(eventName, params = {}) {
  if (!isAnalyticsConfigured()) {
    return;
  }

  ReactGA.event(eventName, params);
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

/**
 * Product detail page viewed (/pesatrack, /ndotoni, /intelyflow, …).
 * @param {{ product: string, page?: string }} options - `page` defaults to `product`
 */
export function trackProductPageView({ product, page = product }) {
  sendEvent(ANALYTICS_EVENTS.PRODUCT_PAGE_VIEW, {
    [ANALYTICS_PARAMS.PRODUCT]: product,
    [ANALYTICS_PARAMS.PAGE]: page,
    ...getAttributionEventParams(),
  });

  if (product === PRODUCTS.PESATRACK) {
    sendEvent(ANALYTICS_EVENTS.PESATRACK_PAGE_VIEW, {
      [ANALYTICS_PARAMS.PAGE]: page,
      [ANALYTICS_PARAMS.PRODUCT]: product,
      ...getAttributionEventParams(),
    });
  }
}

/** @deprecated Use trackProductPageView — kept for direct imports */
export function trackPesaTrackPageView() {
  trackProductPageView({ product: PRODUCTS.PESATRACK, page: PRODUCTS.PESATRACK });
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

/**
 * GitHub, website, demo, view project, etc.
 * @param {{ product: string, page: string, linkType: string }} options
 */
export function trackOutboundClick({ product, page, linkType }) {
  sendEvent(ANALYTICS_EVENTS.OUTBOUND_CLICK, {
    [ANALYTICS_PARAMS.PRODUCT]: product,
    [ANALYTICS_PARAMS.PAGE]: page,
    [ANALYTICS_PARAMS.LINK_TYPE]: linkType,
    ...getAttributionEventParams(),
  });
}

/**
 * A way to reach Akil was clicked (email, LinkedIn, GitHub, X).
 * @param {{ method: string, page: string }} options - see CONTACT_METHODS / PAGES
 */
export function trackContactClick({ method, page }) {
  sendEvent(ANALYTICS_EVENTS.CONTACT_CLICK, {
    [ANALYTICS_PARAMS.METHOD]: method,
    [ANALYTICS_PARAMS.PAGE]: page,
    ...getAttributionEventParams(),
  });
}

/** The contact form was sent successfully. No form content is recorded. */
export function trackContactFormSubmit() {
  sendEvent(ANALYTICS_EVENTS.CONTACT_FORM_SUBMIT, getAttributionEventParams());
}

/** @param {{ page: string }} options */
export function trackCvDownload({ page }) {
  sendEvent(ANALYTICS_EVENTS.CV_DOWNLOAD, {
    [ANALYTICS_PARAMS.PAGE]: page,
    ...getAttributionEventParams(),
  });
}
