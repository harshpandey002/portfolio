# Infrastructure

Identifiers, addresses and secrets are left out on purpose (this repo is public). On the Mac they are in Claude's local memory for this folder.

## Domain and DNS

- `harshpandey.com` is registered at Hostinger, which also hosts its DNS. Hostinger provides no web hosting here: only DNS and one VPS.
- Records in use:

| Name | Points to | Serves |
| --- | --- | --- |
| `@`, `www` | Vercel | Portfolio |
| `pouch` | GitHub Pages | Pouch landing page |
| `unscroll` | Vercel | Unscroll landing page |
| `bluffclub` | Render static site | Bluff Club front page |
| `play-bluffclub` | Render web service | Bluff Club game server |
| `trading` | Hostinger VPS | Algo Trading |
| `analytics` | Vercel | Analytics dashboard |
| `_vercel` (TXT) | one verification value per Vercel subdomain | domain ownership checks |

- Add only what a task needs. Never edit or remove other records. Adding a Vercel subdomain needs both a CNAME (use the target Vercel recommends for that domain) and a `_vercel` TXT value.

## Hosting

- **Vercel** (hobby plan, one team): portfolio, unscroll-site, analytics-dashboard. All connected to GitHub and deploying `main`.
- **GitHub Pages:** pouch-site.
- **Render:** Bluff Club static site and web service (free plan; the service sleeps when idle).
- **Hostinger VPS:** Algo Trading only.

## Analytics

- **PostHog (US cloud)**, two organisations with one project each:
  - "Apps & Sites": the portfolio, the Pouch app, the Pouch site and the Unscroll site. Web events are told apart by `$host`; Pouch app events by `$lib = posthog-react-native`.
  - "Bluff Club": the game.
- The portfolio and Pouch site use cookieless mode, so there is no consent banner and visitor IDs change daily. Full wiring: [analytics.md](analytics.md).
- **App Store Connect** supplies store numbers for Pouch and Unscroll.
- Everything is shown together at analytics.harshpandey.com.

## Accounts and tools on the Mac

- GitHub CLI (`gh`) and Vercel CLI (`npx vercel`) are signed in.
- The App Store Connect API key file is in `~/.appstoreconnect/private_keys/`; `~/Code/unscroll/scripts/asc.py` shows how to sign requests with it.
- Claude has connectors for Hostinger (DNS, VPS), Vercel, Render and PostHog. Prefer them or the CLIs over the browser.
- PostHog asks for re-authentication before creating API keys.
