/** GA4 measurement ID (Vite exposes VITE_* at build time). */
export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID ?? "";

export const isAnalyticsConfigured = () =>
  typeof GA_MEASUREMENT_ID === "string" && GA_MEASUREMENT_ID.length > 0;

/** sessionStorage key for first-touch UTM params in the current tab session */
export const ATTRIBUTION_STORAGE_KEY = "marketing_attribution";

export const ANALYTICS_EVENTS = {
  /** Primary product landing page event (all products) */
  PRODUCT_PAGE_VIEW: "product_page_view",
  /** Legacy PesaTrack event — kept for existing reports & funnels */
  PESATRACK_PAGE_VIEW: "pesatrack_page_view",
  STORE_CLICK: "store_click",
  OUTBOUND_CLICK: "outbound_click",
  /** Email / LinkedIn / GitHub / X click (a way to reach Akil) */
  CONTACT_CLICK: "contact_click",
  /** Contact form sent successfully */
  CONTACT_FORM_SUBMIT: "contact_form_submit",
  CV_DOWNLOAD: "cv_download",
};

export const ANALYTICS_PARAMS = {
  PAGE: "page",
  PRODUCT: "product",
  STORE: "store",
  LINK_TYPE: "link_type",
  METHOD: "method",
  UTM_SOURCE: "utm_source",
  UTM_MEDIUM: "utm_medium",
  UTM_CAMPAIGN: "utm_campaign",
  UTM_CONTENT: "utm_content",
  UTM_TERM: "utm_term",
};

export const PRODUCTS = {
  PESATRACK: "pesatrack",
  NDOTONI: "ndotoni",
  INTELYFLOW: "intelyflow",
  NETWORK_MONITORING: "network_monitoring",
  PORTFOLIO: "portfolio",
};

export const STORES = {
  GOOGLE_PLAY: "google_play",
  APP_STORE: "app_store",
};

/** Where the user clicked (context), not the URL path */
export const PAGES = {
  PESATRACK: "pesatrack",
  NDOTONI: "ndotoni",
  INTELYFLOW: "intelyflow",
  PESATRACK_CASE_STUDY: "pesatrack_case_study",
  PORTFOLIO_PROJECTS: "portfolio_projects",
  PORTFOLIO_FOOTER: "portfolio_footer",
  PORTFOLIO_HERO: "portfolio_hero",
  PORTFOLIO_ABOUT: "portfolio_about",
  PORTFOLIO_CONTACT: "portfolio_contact",
  PORTFOLIO_NAVBAR: "portfolio_navbar",
};

export const CONTACT_METHODS = {
  EMAIL: "email",
  LINKEDIN: "linkedin",
  GITHUB: "github",
  X: "x",
};

export const LINK_TYPES = {
  GITHUB: "github",
  WEBSITE: "website",
  LIVE_DEMO: "live_demo",
  VIEW_PROJECT: "view_project",
  PROJECT_CARD_IMAGE: "project_card_image",
  SEE_ALL_GITHUB: "see_all_github",
};

/** SPA routes that represent a product detail page */
export const PRODUCT_ROUTE_MAP = {
  "/pesatrack": PRODUCTS.PESATRACK,
  "/ndotoni": PRODUCTS.NDOTONI,
  "/intelyflow": PRODUCTS.INTELYFLOW,
};
