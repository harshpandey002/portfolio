# How analytics is wired

Last reviewed: 2026-12-23. Read this before adding or renaming an event, adding a site, or changing the dashboard.

## The flow

```
portfolio ─┐
Pouch site ─┤                       ┌─ saved endpoints ─┐
Unscroll site ─┼─▶ PostHog "Apps & Sites" ─┤                   │
Pouch app ──┘                       └───────────────────┼─▶ analytics.harshpandey.com
Bluff Club ───▶ PostHog "Bluff Club" ── saved endpoint ──┤      (server-side only)
Pouch, Unscroll (store) ─▶ App Store Connect reports ───┘
```

PostHog is the US cloud (`us.posthog.com`; events post to `us.i.posthog.com`). The two PostHog projects sit in two separate organisations, so they cannot be queried together.

The project tokens that sites and apps send with (`phc_…`) are write-only and public by design; they already sit in public source. Reading data needs a personal API key, which is a secret.

## Each source

| Source | Where it starts | Library | Sends only when | Identity |
| --- | --- | --- | --- | --- |
| Portfolio | `helper/analytics.js`, called from `pages/_app.js` | `posthog-js`, loaded after the page | hostname is `harshpandey.com` or `www.harshpandey.com`, and both env vars are set | cookieless (`cookieless_mode: 'always'`, no person profiles) |
| Pouch site | `assets/analytics.js`, loaded by all three pages | PostHog snippet | hostname is `pouch.harshpandey.com` | cookieless, same settings |
| Unscroll site | inline script at the end of `index.html` | PostHog script tag | on the live page | in-memory only (`persistence: 'memory'`), nothing stored |
| Pouch app | `src/services/analytics.ts` (delivery) and `src/lib/analytics.ts` (what may be sent) | `posthog-react-native` | not a development build, and the user's "usage stats" switch in Profile is on (default on) | anonymous install id; no `identify()` anywhere; GeoIP off, country from the phone's region setting |
| Bluff Club | `client/analytics.ts` | `posthog-js` | build has `VITE_POSTHOG_KEY` (committed in `client/.env.production`) and the page is not on localhost or a LAN address | profile only once someone joins a game |

Everywhere: autocapture, session recording, surveys and heatmaps are off. Only page views and named events are sent. Nothing a person types is ever sent.

Portfolio env vars (Vercel and local `.env`): `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN`, `NEXT_PUBLIC_POSTHOG_HOST`.

## Events

- **All websites:** `$pageview`, `$pageleave`. Tell sites apart with `properties.$host`.
- **Pouch site:** `download_clicked` with `placement` = `header`, `hero`, `pricing` or `other` (which part of the page the App Store link was in).
- **Unscroll site:** `story_locked`, `habits_completed`, `receipt_seen`.
- **Pouch app** (tell apart with `properties.$lib = 'posthog-react-native'`): lifecycle events `Application Installed`, `Application Opened`, `Application Backgrounded`, `Application Updated`; and named events `tab_viewed`, `feature_opened`, `expense_added`, `expense_edited`, `expense_deleted`, `income_saved`, `recurring_saved`, `category_saved`, `tag_saved`, `group_saved`, `group_bulk_added`, `search_used`, `search_result_opened`, `calendar_day_selected`, `export_started`, `theme_changed`, `currency_changed`, `usage_stats_toggled`, `guide_closed`, `whats_new_shown`, `update_prompt_result`. Every event carries `theme`, `scheme`, `currency_code`, `ota_update_id`, `region`. The allowed events and properties are a typed list in `src/lib/analytics.ts`; a new event must be added there.
- **Bluff Club:** `$pageview`, `$pageleave`, `player joined`, `game started`, `game finished`.

Privacy text must match what is collected: the Pouch site's `privacy.html` ("This website") and the app's privacy policy describe it. Change them together with the code.

## Saved endpoints (what the dashboard reads)

A saved endpoint is a query stored in PostHog and run at `POST /api/projects/<project id>/endpoints/<name>/run` with `Authorization: Bearer <personal API key>`. Each is cached for one hour. The response has `columns` and `results` (rows as arrays).

In "Apps & Sites":

| Name | Returns | Window |
| --- | --- | --- |
| `web_daily` | `day, host, views, visitors` for the three sites (`www.` stripped from host) | 90 days |
| `web_pages` | `host, path, referrer, views, visitors` | 30 days, top 500 |
| `web_actions` | `day, host, event, placement, total` for every non-`$` event on the three sites | 90 days |
| `pouch_app_daily` | `day, active_users, opens, installs, expenses_added, events` | 90 days |
| `pouch_app_events` | `event, app_version, total, users` | 30 days |
| `pouch_app_summary` | `users_30d, users_7d, installs_30d, installs_all` (one row) | — |

In "Bluff Club":

| Name | Returns | Window |
| --- | --- | --- |
| `bluff_daily` | `day, views, visitors, players_joined, games_started, games_finished` | 90 days |

The three web endpoints filter on a fixed list of hosts: `harshpandey.com`, `www.harshpandey.com`, `pouch.harshpandey.com`, `unscroll.harshpandey.com`. **A new site will not appear until its host is added to all three queries.**

Manage endpoints through the PostHog connector (`endpoint-create`, `endpoint-update`, `endpoint-run`) or in the PostHog app under Endpoints. Editing a query creates a new version; the dashboard always calls the current one.

## The dashboard's key

One personal PostHog API key, limited to the two projects, with the single scope "Endpoint: read". It can run saved endpoints and is refused by the free-form query API. It lives only in the dashboard's Vercel environment (`POSTHOG_API_KEY`) and in `.env.local` on the Mac. Creating or rolling it is done in PostHog under Settings → Personal API keys, which asks for re-authentication.

## App Store numbers

- Source: App Store Connect's Analytics Reports API. An "ongoing" report request exists for each app (created 2026-12-23); Apple then publishes daily report files a day or two late.
- The dashboard (`lib/appstore.ts`) signs a short-lived token with the App Store Connect API key, finds the app's ongoing request, and reads three reports by name: "App Downloads Standard" (downloads, updates excluded), "App Store Discovery and Engagement Standard" (impressions, product page views) and "App Sessions Standard" (sessions, only from people who share analytics with developers).
- Each report file is cached for a week (it never changes once published); the per-app summary for six hours.
- Unscroll has no in-app analytics by choice, so these reports are its only usage numbers.

## Recipes

- **Add an event to a website:** call `posthog.capture('name', {...})`. It shows under "Actions on the sites" with no other change, because `web_actions` returns every named event.
- **Add an event to the Pouch app:** add it to the typed list in `src/lib/analytics.ts`, call `track()`. It shows in "What people do in the app" once it is in the top 12; for a tile or chart, add a column to `pouch_app_daily` and read it in the dashboard.
- **Add a website:** send to "Apps & Sites" in cookieless mode, add the host to the three web endpoints, add it to `SITES` in `analytics-dashboard/app/page.tsx`.
- **Add a chart or tile:** make sure an endpoint returns the number, then use `Tile` or `Chart` in `app/page.tsx`. One measure per chart; no dual axes.

## Things that mislead

- Cookieless visitor ids change every day, so "visitors" over a period is a sum of daily visitors, not unique people.
- Tracking started between 2026-12-15 and 2026-12-22; earlier dates are empty, not zero traffic.
- Pouch's `Application Installed` only counts installs made since tracking shipped (version 1.7.0), not all installs ever. App Store downloads are the complete figure.
- Local runs and preview deployments are silent on purpose, so testing an event needs the live site (or temporarily relaxing the hostname check, without committing that).
