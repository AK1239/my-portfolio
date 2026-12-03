# Portfolio analytics events (GA4)

All events include UTM parameters when present in the landing URL (session attribution).

Register these **event-scoped custom dimensions** in GA4 Admin once (optional but recommended): `product`, `page`, `store`, `link_type`, `method`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`.

## Events

| Event | When | Key parameters |
|-------|------|----------------|
| `page_view` | Any route change | path in page URL |
| `product_page_view` | User opens `/pesatrack`, `/ndotoni`, or `/intelyflow` | `product`, `page`, UTMs |
| `pesatrack_page_view` | Same as above, **PesaTrack only** (legacy) | `product`, `page`, UTMs |
| `store_click` | Google Play or App Store button | `store`, `product`, `page`, UTMs |
| `outbound_click` | GitHub, website, demo, view project, etc. | `product`, `page`, `link_type`, UTMs |
| `contact_click` | Email, LinkedIn, GitHub or X link clicked | `method`, `page`, UTMs |
| `contact_form_submit` | Contact form sent successfully (no form content recorded) | UTMs |
| `cv_download` | Resume / CV link clicked | `page`, UTMs |

## `product` values

- `pesatrack`, `ndotoni`, `intelyflow`, `network_monitoring`, `portfolio`

## `page` values (click context)

- Product slug on detail pages: `pesatrack`, `ndotoni`, `intelyflow`
- `portfolio_projects` — project card on home
- `portfolio_hero`, `portfolio_about`, `portfolio_contact`, `portfolio_navbar` — the section the link sits in
- `portfolio_footer` — “See all my projects”

## `method` values (`contact_click`)

- `email`, `linkedin`, `github`, `x`

## `link_type` values (`outbound_click`)

- `github`, `website`, `live_demo`, `view_project`, `project_card_image`, `see_all_github`

## Suggested key events

Mark as **key events** in GA4: `store_click`, `contact_form_submit`, `contact_click` (method = email), optionally `cv_download` and `product_page_view`.

## Funnel example (PesaTrack)

`product_page_view` (product = pesatrack) → `store_click` (product = pesatrack)

Break down by `utm_content` or session campaign.
