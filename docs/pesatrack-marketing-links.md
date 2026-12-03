# PesaTrack marketing links (UTM templates)

Base URL: `https://akilkhatri.com/pesatrack`

Use lowercase values and underscores. Campaign includes year for easier comparison later.

## Convention

| Parameter | Role | Example |
|-----------|------|---------|
| `utm_source` | Platform | `instagram`, `whatsapp`, `linkedin`, `youtube` |
| `utm_medium` | Channel type | `social`, `messaging` |
| `utm_campaign` | Campaign name | `pesatrack_launch_2026` |
| `utm_content` | Creative / placement | `reel_01`, `bio`, `direct_share` |
| `utm_term` | Optional (paid search) | omit for organic social |

## Ready-to-use links

Replace `pesatrack_launch_2026` when you start a new campaign.

### Instagram Reel 01

```
https://akilkhatri.com/pesatrack?utm_source=instagram&utm_medium=social&utm_campaign=pesatrack_launch_2026&utm_content=reel_01
```

### Instagram Bio

```
https://akilkhatri.com/pesatrack?utm_source=instagram&utm_medium=social&utm_campaign=pesatrack_launch_2026&utm_content=bio
```

### WhatsApp direct share

```
https://akilkhatri.com/pesatrack?utm_source=whatsapp&utm_medium=messaging&utm_campaign=pesatrack_launch_2026&utm_content=direct_share
```

### LinkedIn post 01

```
https://akilkhatri.com/pesatrack?utm_source=linkedin&utm_medium=social&utm_campaign=pesatrack_launch_2026&utm_content=post_01
```

### YouTube video 01

```
https://akilkhatri.com/pesatrack?utm_source=youtube&utm_medium=social&utm_campaign=pesatrack_launch_2026&utm_content=video_01
```

## Tips

- Always send social traffic to `/pesatrack`, not the homepage, so page views and store clicks stay in one funnel.
- Increment `utm_content` per reel/post (`reel_02`, `reel_03`) to compare creatives in GA4.

## How campaign data reaches the stores

When a visitor lands with UTMs, the site remembers them for the tab session and,
at the moment they click a store button, adds them to the store link:

| Store | Added to the link | Where to see it |
|-------|-------------------|-----------------|
| Google Play | `referrer=utm_source%3D…%26utm_campaign%3D…` (URL-encoded UTM string) | Play Console → Statistics / Acquisition reports, and Firebase `first_open` campaign data on the app |
| App Store | `ct=<utm_campaign>` | App Store Connect → App Analytics → Campaigns |

- Nothing is added when the visitor arrived without UTMs, and an existing
  `referrer` / `ct` on the link is never overwritten.
- Use the same `utm_campaign` value everywhere so the web `store_click` event,
  Play Console and App Store Connect line up.
- Play attribution only reaches an install if the user installs straight after
  the click; it is not a guarantee for every install.
