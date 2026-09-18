# PesaTrack analytics — testing checklist

Use this after analytics code is deployed and `VITE_GA_MEASUREMENT_ID` is set locally and on Netlify.

## Prerequisites

- [ ] `.env.local` contains `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX` (see [GA4 setup](./pesatrack-analytics-ga4-setup.md))
- [ ] Netlify **Production** env var `VITE_GA_MEASUREMENT_ID` is set (see below)
- [ ] Site redeployed after adding the Netlify variable
- [ ] Chrome with [Google Analytics Debugger](https://chromewebstore.google.com/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna) **enabled** (for DebugView)
- [ ] GA4 **Admin → DebugView** open in another tab

Local dev runs with `debug_mode` automatically (`import.meta.env.DEV`).

---

## Netlify: set the measurement ID

1. Log in to [Netlify](https://app.netlify.com) → your **akilkhatri.com** site.
2. **Site configuration** → **Environment variables** → **Add a variable** → **Add a single variable**.
3. **Key:** `VITE_GA_MEASUREMENT_ID`  
   **Value:** your Measurement ID (e.g. `G-4RF10YYQTC`).
4. **Scopes:** enable **Production** (optional: **Deploy previews** for PR testing).
5. **Save**.
6. **Deploys** → **Trigger deploy** → **Deploy site** (must rebuild so Vite embeds the variable).

Verify in a production build log that the build completed after the env change. The ID will appear in client JS (this is normal for GA4).

---

## 1. Analytics disabled (sanity)

| Step | Action | Expected |
|------|--------|----------|
| 1.1 | Rename or remove `VITE_GA_MEASUREMENT_ID` in `.env.local`, restart `npm run dev` | No console errors; no events in DebugView |

Restore `.env.local` before continuing.

---

## 2. PesaTrack page view

| Step | Action | Expected |
|------|--------|----------|
| 2.1 | `npm run dev` → open `http://localhost:5173/pesatrack` | DebugView: `page_view` with page `/pesatrack` |
| 2.2 | Same visit | DebugView: `pesatrack_page_view` with `page=pesatrack` |
| 2.3 | Production: open `https://akilkhatri.com/pesatrack` | GA4 **Realtime** shows active user; events within ~30s |

---

## 3. UTM capture (Instagram-style)

Open (adjust port for local):

```text
http://localhost:5173/pesatrack?utm_source=instagram&utm_medium=social&utm_campaign=pesatrack_launch_2026&utm_content=reel_01
```

| Step | Action | Expected |
|------|--------|----------|
| 3.1 | Load URL above | `pesatrack_page_view` includes `utm_source=instagram`, `utm_medium=social`, `utm_campaign=pesatrack_launch_2026`, `utm_content=reel_01` |
| 3.2 | DevTools → Application → Session Storage → `marketing_attribution` | JSON with same UTM fields |
| 3.3 | Click **Google Play** | `store_click` with `store=google_play`, `product=pesatrack`, `page=pesatrack`, same UTMs |
| 3.4 | Repeat with **App Store** | `store_click` with `store=app_store` |

---

## 4. WhatsApp-style UTM

```text
/pesatrack?utm_source=whatsapp&utm_medium=messaging&utm_campaign=pesatrack_launch_2026&utm_content=direct_share
```

| Step | Action | Expected |
|------|--------|----------|
| 4.1 | New tab (fresh session), load URL | UTMs on `pesatrack_page_view` reflect whatsapp / messaging / direct_share |
| 4.2 | Store click | `store_click` carries whatsapp UTMs |

---

## 5. Direct / no UTM

| Step | Action | Expected |
|------|--------|----------|
| 5.1 | New incognito tab → `/pesatrack` (no query string) | `pesatrack_page_view` fires; UTM params absent or not set |
| 5.2 | Store click | `store_click` fires; no UTM params (unless old sessionStorage from same tab—use fresh incognito) |

---

## 6. Portfolio projects card (secondary path)

| Step | Action | Expected |
|------|--------|----------|
| 6.1 | Open `/` → Projects → PesaTrack → **Google Play** | `store_click` with `page=portfolio_projects`, `product=pesatrack` |
| 6.2 | Land with UTMs on `/pesatrack` first, then navigate home and click Play from card | UTMs still on `store_click` if same tab/session (sessionStorage) |

---

## 7. SPA navigation

| Step | Action | Expected |
|------|--------|----------|
| 7.1 | Load `/` then client-navigate to `/pesatrack` (link/image) | `page_view` for `/pesatrack`; `pesatrack_page_view` on mount |
| 7.2 | Load `/pesatrack?utm_source=instagram&...` then click “Back to portfolio” → return to `/pesatrack` | Second visit: new `page_view` / `pesatrack_page_view`; UTMs remain in sessionStorage |

---

## 8. Production smoke test

After Netlify deploy:

- [ ] `https://akilkhatri.com/pesatrack?utm_source=instagram&utm_medium=social&utm_campaign=pesatrack_launch_2026&utm_content=prod_smoke`
- [ ] Realtime → Events: `pesatrack_page_view`, then `store_click`
- [ ] **Admin → Events** → confirm `store_click` and `pesatrack_page_view` appear within 24h (DebugView is immediate)

---

## 9. GA4 admin follow-ups (after first events)

- [ ] Register custom dimensions (see [GA4 setup](./pesatrack-analytics-ga4-setup.md))
- [ ] Mark **`store_click`** as key event
- [ ] Save Funnel exploration: `pesatrack_page_view` → `store_click`

---

## Troubleshooting

| Issue | Check |
|-------|--------|
| No events locally | `.env.local` set? Restart dev server after env changes. |
| No events on production | Netlify env var + redeploy; view page source/build—not required to see ID in HTML, but build must run after env add. |
| DebugView empty | GA Debugger extension on; use same GA property as Measurement ID. |
| Double page views | Ensure manual gtag snippet is **not** in `index.html` (app uses `react-ga4` only). |
| `ERR_BLOCKED_BY_CLIENT` on `/src/.../events.js` | Ad blocker blocked a path containing `analytics`. Code lives under `src/measurement/`; disable the blocker for localhost or test in Incognito without extensions. |
| MetaMask / `contentscript.js` warnings | Browser extension noise; not from this site. |
