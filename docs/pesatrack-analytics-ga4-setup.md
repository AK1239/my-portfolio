# GA4 setup for akilkhatri.com (PesaTrack funnel)

Complete these steps in [Google Analytics](https://analytics.google.com) before or right after deploying analytics code.

## 1. Create property and web stream

1. **Admin** (gear) → **Create** → **Property** (if you do not have one for the portfolio).
2. Property name: e.g. `Akil Khatri Portfolio`.
3. Reporting time zone: your local zone (e.g. `(GMT+03:00) Dar es Salaam`).
4. Currency: as needed for reporting.
5. **Admin** → **Data collection and modification** → **Data streams** → **Add stream** → **Web**.
6. Website URL: `https://akilkhatri.com`
7. Stream name: e.g. `Portfolio production`.
8. Copy the **Measurement ID** (format `G-XXXXXXXXXX`).

## 2. Environment variable

| Where | Variable | Value |
|-------|----------|--------|
| Local dev | `.env.local` (not committed) | `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX` |
| Netlify | Site configuration → Environment variables | Same name and value for **Production** |

### Netlify (required for production tracking)

1. [Netlify dashboard](https://app.netlify.com) → your site → **Site configuration** → **Environment variables**.
2. Add **`VITE_GA_MEASUREMENT_ID`** = your web stream Measurement ID.
3. Scope: **Production** (optional: Deploy previews).
4. **Trigger deploy → Deploy site** so Vite picks up the variable at build time.

Without this variable, the analytics module no-ops in production builds.

Full verification steps: [pesatrack-analytics-testing.md](./pesatrack-analytics-testing.md).

## 3. Custom dimensions (event-scoped)

**Admin** → **Data display** → **Custom definitions** → **Create custom dimension**

Register these so `store_click` and campaign breakdowns appear in reports (Event scope):

| Dimension name | Event parameter |
|----------------|-----------------|
| Store | `store` |
| Product | `product` |
| Page (context) | `page` |
| UTM content | `utm_content` |
| UTM campaign | `utm_campaign` |
| UTM source | `utm_source` |
| UTM medium | `utm_medium` |

Note: Standard acquisition reports still use session campaign from landing URLs; these dimensions help Explorations and event-level breakdowns.

Event names and parameters for all projects: [analytics-events-reference.md](./analytics-events-reference.md).

## 4. Key event (conversion)

**Admin** → **Events** → find **`store_click`** after you have sent test events from the site (or add via **Create event** if needed).

Toggle **Mark as key event** for `store_click` so store outbound clicks are easy to track as conversions.

Optionally mark **`pesatrack_page_view`** as a key event if you want product-page visits as a primary metric.

## 5. DebugView during development

1. Install [Google Analytics Debugger](https://chromewebstore.google.com/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna) (Chrome), or enable debug mode in dev builds when implemented.
2. **Admin** → **Data display** → **DebugView** — confirm events while testing `/pesatrack` and store buttons.

## 6. Recommended Exploration (after data flows)

**Explore** → **Funnel exploration**:

1. Step 1: `pesatrack_page_view`
2. Step 2: `store_click` where `product` = `pesatrack`
3. Breakdown: `utm_content` or Session campaign

Save the report for recurring campaign reviews.

## 7. Privacy note

Add a sentence to your site privacy policy (or footer legal page) that the site uses Google Analytics to measure aggregate traffic. Avoid sending personal data in event parameters.
