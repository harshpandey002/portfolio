# Pouch

A minimalist expense tracker for iPhone. Free, with every feature included.

- **Status:** live on the App Store since 2026-08 (`app.json` says version 1.7.1, build 12 as of 2026-12-23). An Android release is planned.
- **App Store:** https://apps.apple.com/app/id6779575380 . Bundle ID `com.harshpandey.pouch`.

## App (`Pouch` repo, private)

- **Stack:** Expo SDK 56, React Native 0.85, React 19, on-device SQLite. Analytics through `posthog-react-native`.
- **Docs to read in that repo:** `CLAUDE.md` (rules), `HANDOFF.md` (living status and decisions), `LAUNCH.md` (release and over-the-air update recipes).
- **Commands:** `npx expo run:ios` (a dev build is required; Expo Go will not work), `npx tsc --noEmit`, `npm test`, `npx expo lint`, `npx expo export --platform ios --output-dir /tmp/x`.
- **Gate before claiming it works:** clean `tsc`, passing tests, a successful export. Run on a simulator for UI changes.

### Rules that matter most

- Commit straight to `main`; no branches or pull requests unless asked.
- Update `HANDOFF.md` in the same commit as any feature, flag or decision change.
- The app is live, so on-device data is sacred: never drop, rename or rewrite tables or columns; schema changes need an explicit idempotent upgrade step; test by installing the new build over the old one.
- Users only get changes through a store release or an over-the-air update. JS-only fixes can go over the air; native changes need a store release with a version bump.
- Every version bump adds an entry to `src/lib/whatsNew.ts`.
- Keep new code cross-platform for the coming Android release.
- Subscription paywall code exists but is parked (`SUBSCRIPTIONS_ENABLED`). Do not switch it on without Harsh deciding what happens to the "free forever" promise on the site.

## Landing page (`pouch-site` repo, public)

- **Live:** pouch.harshpandey.com, served by GitHub Pages from `main`. Plain HTML, CSS and JS; no build step.
- **Pages:** `index.html`, `privacy.html`, `support.html`. `pricing.html` is only a redirect to `/#pricing`.
- The home page ends with a dark pricing section: the heading "The one expense you will never log.", a short description and a receipt that prints as it scrolls into view (same design as Unscroll's).
- Asset links are versioned (`assets/site.css?v=3`, `site.js?v=2`, `analytics.js?v=2`); bump them when the files change.
- Analytics event: `download_clicked` with `placement` of `header`, `hero`, `pricing` or `other`.
- Preview locally with `python3 -m http.server` in the folder. A push to `main` is live within about a minute.

## Decisions

- 2026-12-22: The separate pricing page was replaced by the receipt section, because a whole page for a price of zero was more than it needed.
- 2026-12-22: "More apps" in the footer links to the portfolio's `/apps` page in a new tab.

## Numbers

Dashboard sections "Pouch app" and "Websites" (PostHog), plus "App Store" (Apple's reports).
