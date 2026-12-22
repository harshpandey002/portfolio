# Apps

Last reviewed: 2026-12-23.

| App | What it is | Status | Code | Live at | Details |
| --- | --- | --- | --- | --- | --- |
| Portfolio | Personal site, projects and apps pages | Live | `portfolio` (this repo, public) | harshpandey.com | [portfolio.md](portfolio.md) |
| Pouch | iPhone expense tracker | Live on the App Store | `Pouch` (private) + `pouch-site` (public) | pouch.harshpandey.com | [pouch.md](pouch.md) |
| Unscroll | iPhone app blocker | Coming soon (not yet released) | `unscroll` (private) + `unscroll-site` (private) | unscroll.harshpandey.com | [unscroll.md](unscroll.md) |
| Bluff Club | Multiplayer bluffing party game in the browser | Live | `bluff-club` (private) | bluffclub.harshpandey.com | [bluff-club.md](bluff-club.md) |
| Algo Trading | Private options trading desk | Live, single user | `algo-trading` (private) | trading.harshpandey.com | [algo-trading.md](algo-trading.md) |
| Analytics dashboard | Private numbers for all of the above | Live, behind a password | `analytics-dashboard` (private) | analytics.harshpandey.com | [analytics-dashboard.md](analytics-dashboard.md) |

All repos are under the GitHub account `harshpandey002`. On the Mac they are sibling folders in `~/Code/` (`Pouch`, `pouch-site`, `unscroll`, `unscroll/site`, `bluff-club`, `algo-trading`, `analytics-dashboard`).

Public-facing apps (the ones on the portfolio's `/apps` page): Pouch, Bluff Club, Unscroll. Algo Trading is listed on `/projects` only.

How things ship: [deployment.md](deployment.md). How analytics is wired: [analytics.md](analytics.md). Domains, DNS and accounts: [infrastructure.md](infrastructure.md). Adding an app: [new-app-checklist.md](new-app-checklist.md).

## Cross-app conventions

- Every landing page links to `https://harshpandey.com/apps` as "More apps", opening in a new tab.
- Every site and app reports to PostHog; the dashboard reads from saved PostHog endpoints. A new event only shows on the dashboard if a saved endpoint returns it.
- Static sites version their asset links (`site.css?v=3`) because phones cache them hard. Bump the number when the file changes.
- Free things say so plainly. Pouch's "free forever" is a public promise.
