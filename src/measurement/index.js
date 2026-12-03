import ReactGA from "react-ga4";
import { GA_MEASUREMENT_ID, isAnalyticsConfigured } from "./constants.js";
import { captureSessionAttribution } from "./utm.js";

let initialized = false;

/**
 * Initialize GA4 once. Safe to call multiple times.
 * @param {{ debug?: boolean }} [options] - debug enables GA4 debug_mode (use in dev only)
 */
export function initAnalytics(options = {}) {
  if (initialized || !isAnalyticsConfigured()) {
    return;
  }

  const isDev = import.meta.env.DEV;
  const debug = options.debug ?? isDev;

  ReactGA.initialize(GA_MEASUREMENT_ID, {
    gaOptions: {
      send_page_view: false,
    },
    gtagOptions: debug ? { debug_mode: true } : {},
  });

  captureSessionAttribution();
  initialized = true;
}

export {
  isAnalyticsConfigured,
  GA_MEASUREMENT_ID,
  ANALYTICS_EVENTS,
  ANALYTICS_PARAMS,
  PRODUCTS,
  STORES,
  PAGES,
  LINK_TYPES,
  CONTACT_METHODS,
  PRODUCT_ROUTE_MAP,
} from "./constants.js";

export {
  parseUtmsFromSearch,
  captureSessionAttribution,
  getAttribution,
  getAttributionEventParams,
  applyStoreAttribution,
} from "./utm.js";

export {
  trackPageView,
  trackProductPageView,
  trackPesaTrackPageView,
  trackStoreClick,
  trackOutboundClick,
  trackContactClick,
  trackContactFormSubmit,
  trackCvDownload,
} from "./events.js";
