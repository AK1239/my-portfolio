/** GA4 measurement ID (Vite exposes VITE_* at build time). */
export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID ?? "";

export const isAnalyticsConfigured = () =>
  typeof GA_MEASUREMENT_ID === "string" && GA_MEASUREMENT_ID.length > 0;

/** sessionStorage key for first-touch UTM params in the current tab session */
export const ATTRIBUTION_STORAGE_KEY = "marketing_attribution";

export const ANALYTICS_EVENTS = {
  PESATRACK_PAGE_VIEW: "pesatrack_page_view",
  STORE_CLICK: "store_click",
};

export const ANALYTICS_PARAMS = {
  PAGE: "page",
  PRODUCT: "product",
  STORE: "store",
  UTM_SOURCE: "utm_source",
  UTM_MEDIUM: "utm_medium",
  UTM_CAMPAIGN: "utm_campaign",
  UTM_CONTENT: "utm_content",
  UTM_TERM: "utm_term",
};

export const PRODUCTS = {
  PESATRACK: "pesatrack",
  NDOTONI: "ndotoni",
};

export const STORES = {
  GOOGLE_PLAY: "google_play",
  APP_STORE: "app_store",
};

export const PAGES = {
  PESATRACK: "pesatrack",
  PORTFOLIO_PROJECTS: "portfolio_projects",
};
