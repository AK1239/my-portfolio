/**
 * Pure helpers that carry marketing attribution into store links, so installs
 * can be tied to a campaign in Play Console / App Store Connect.
 * No imports on purpose: easy to check in isolation.
 */

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/**
 * @param {string} url - store URL
 * @param {"google_play" | "app_store"} store
 * @param {Record<string, string>} attribution - UTM values (may be empty)
 * @returns {string} url with attribution added; unchanged when there is none
 */
export function withStoreAttribution(url, store, attribution) {
  const utms = UTM_KEYS.filter((key) => attribution[key]);
  if (utms.length === 0) {
    return url;
  }

  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }

  if (store === "google_play") {
    // Play's install referrer: the whole UTM query string, URL-encoded once,
    // inside `referrer`. Never overwrite one that is already set.
    if (!parsed.searchParams.has("referrer")) {
      const inner = new URLSearchParams();
      for (const key of utms) {
        inner.set(key, attribution[key]);
      }
      parsed.searchParams.set("referrer", inner.toString());
    }
  } else if (store === "app_store") {
    // App Store campaign token (shows in App Analytics → Campaigns). Max 100 chars.
    if (!parsed.searchParams.has("ct") && attribution.utm_campaign) {
      parsed.searchParams.set("ct", attribution.utm_campaign.slice(0, 100));
    }
  }

  return parsed.toString();
}
