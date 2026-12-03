import { ATTRIBUTION_STORAGE_KEY, ANALYTICS_PARAMS } from "./constants.js";
import { withStoreAttribution } from "./storeLinks.js";

const UTM_QUERY_KEYS = [
  ANALYTICS_PARAMS.UTM_SOURCE,
  ANALYTICS_PARAMS.UTM_MEDIUM,
  ANALYTICS_PARAMS.UTM_CAMPAIGN,
  ANALYTICS_PARAMS.UTM_CONTENT,
  ANALYTICS_PARAMS.UTM_TERM,
];

/**
 * @param {string} [search] - window.location.search or similar
 * @returns {Record<string, string>}
 */
export function parseUtmsFromSearch(search = "") {
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  /** @type {Record<string, string>} */
  const utms = {};

  for (const key of UTM_QUERY_KEYS) {
    const value = params.get(key)?.trim();
    if (value) {
      utms[key] = value;
    }
  }

  return utms;
}

function hasAnyUtm(utms) {
  return Object.keys(utms).length > 0;
}

/**
 * Persist UTMs for the current tab session when the landing URL includes them.
 * Does not clear storage when later navigations have no UTMs.
 * Overwrites when a new URL includes UTMs (last-touch within session).
 */
export function captureSessionAttribution(search = window.location.search) {
  if (typeof window === "undefined" || !window.sessionStorage) {
    return;
  }

  const fromUrl = parseUtmsFromSearch(search);
  if (!hasAnyUtm(fromUrl)) {
    return;
  }

  try {
    sessionStorage.setItem(
      ATTRIBUTION_STORAGE_KEY,
      JSON.stringify({ ...fromUrl, captured_at: new Date().toISOString() })
    );
  } catch {
    // sessionStorage full or disabled (private mode)
  }
}

/**
 * UTMs from current URL (if any) merged over stored session attribution.
 * @returns {Record<string, string>}
 */
export function getAttribution(search = window.location.search) {
  const fromUrl = parseUtmsFromSearch(search);
  if (typeof window === "undefined" || !window.sessionStorage) {
    return fromUrl;
  }

  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) {
      return fromUrl;
    }

    const stored = JSON.parse(raw);
    const fromStorage = {};
    for (const key of UTM_QUERY_KEYS) {
      if (typeof stored[key] === "string" && stored[key]) {
        fromStorage[key] = stored[key];
      }
    }

    return { ...fromStorage, ...fromUrl };
  } catch {
    return fromUrl;
  }
}

/** Shape UTM fields for GA4 event parameters. */
export function getAttributionEventParams(search = window.location.search) {
  const attribution = getAttribution(search);
  /** @type {Record<string, string>} */
  const params = {};

  for (const key of UTM_QUERY_KEYS) {
    if (attribution[key]) {
      params[key] = attribution[key];
    }
  }

  return params;
}

/**
 * Call from a store link's onClick, before the browser follows it: adds the
 * session's UTMs to the link (Play `referrer`, App Store `ct`).
 * @param {HTMLAnchorElement} anchor - event.currentTarget
 * @param {"google_play" | "app_store"} store
 */
export function applyStoreAttribution(anchor, store) {
  if (!anchor || typeof anchor.href !== "string") {
    return;
  }
  anchor.href = withStoreAttribution(anchor.href, store, getAttribution());
}
