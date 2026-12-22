# Analytics dashboard

A private page showing the numbers for every site and app.

- **Status:** live since 2026-12-23. **Repo:** `analytics-dashboard` (private). **Live:** analytics.harshpandey.com on Vercel, auto-deploys `main`.
- **Stack:** Next.js 16 (app router, rendered on request), React 19, plain CSS, no chart library. Read that repo's `AGENTS.md`: this Next.js version differs from older ones, and its docs are in `node_modules/next/dist/docs/`.

## How it works

- **Sign-in:** one password, checked on the server. The session is a signed, HTTP-only cookie lasting 30 days (`lib/session.ts`).
- **Sites and apps:** `lib/posthog.ts` runs saved PostHog endpoints. PostHog caches each for an hour.
  - Apps & Sites project: `web_daily`, `web_pages`, `web_actions`, `pouch_app_daily`, `pouch_app_events`, `pouch_app_summary`.
  - Bluff Club project: `bluff_daily`.
- **App Store:** `lib/appstore.ts` reads Apple's analytics reports for Pouch and Unscroll (downloads, impressions, product page views, sessions). Apple publishes them a day or two late. Ongoing reports were switched on for both apps on 2026-12-23.
- **Page:** `app/page.tsx` has one section per product. Each section loads on its own and shows a short message if its source fails.

## Secrets

All in Vercel environment variables (production, marked sensitive) and in `.env.local` on the Mac: `DASHBOARD_PASSWORD`, `SESSION_SECRET`, `POSTHOG_API_KEY`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_PRIVATE_KEY`. Nothing reaches the browser.

The PostHog key is a personal key limited to the two projects with the single scope "Endpoint: read", so it can run the saved endpoints and nothing else.

## Changing it

- **A new number from PostHog:** create or edit a saved endpoint in PostHog (the key cannot run free-form queries), then read it in `app/page.tsx`.
- **A new app in the App Store section:** add it to `STORE_APPS` in `lib/appstore.ts` and create an ongoing analytics report request for it in App Store Connect.
- **Change the password:** update `DASHBOARD_PASSWORD` in Vercel and in `.env.local`, then redeploy.
- **Checks:** `npx tsc --noEmit`, `npm run lint`, `npm run build`.

## Open items

- The App Store code has never run against real report data, because Apple had published none when it was written. Check that section once reports appear and fix the column names if the numbers look wrong.
- Web visitor counts are per day: the sites use cookieless tracking, so the same person on two days counts twice.
- Tracking began 2026-12-15 to 22, so earlier dates are empty.

## Decisions

- 2026-12-23: Hosted on Vercel, not the trading VPS, to keep that server for trading only.
- 2026-12-23: Saved endpoints instead of PostHog's query API, so the key can be read-only and narrow.
