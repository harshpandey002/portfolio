# How each thing deploys

Last reviewed: 2026-12-23. In every repo the production branch is `main`, and a push to `main` goes live. There are no staging environments.

| What | Repo | Host | A push to `main` does | Takes |
| --- | --- | --- | --- | --- |
| Portfolio | `portfolio` | Vercel | builds Next.js and publishes | ~1 min |
| Pouch site | `pouch-site` | GitHub Pages | publishes the files as they are | ~1 min |
| Unscroll site | `unscroll-site` | Vercel | publishes the files as they are | ~1 min |
| Bluff Club | `bluff-club` | Render | rebuilds the static page and the Docker game server | a few min |
| Algo Trading | `algo-trading` | Hostinger VPS | GitHub Actions connects to the server, builds and restarts | a few min |
| Analytics dashboard | `analytics-dashboard` | Vercel | builds Next.js and publishes | ~1 min |
| Pouch app | `Pouch` | App Store / EAS Update | nothing; releases are manual | — |
| Unscroll app | `unscroll` | App Store | nothing; releases are manual | — |

## Portfolio (Vercel)

- Git-connected; framework Next.js 12; no custom build settings.
- Env vars in Vercel: `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN`, `NEXT_PUBLIC_POSTHOG_HOST`.
- Domains: `harshpandey.com` and `www`.
- Before pushing: `npm run dev` to look at it, `npx next lint`.
- After pushing: load the changed page on harshpandey.com.

## Pouch site (GitHub Pages)

- Pages serves the repo root of `main`; the `CNAME` file holds `pouch.harshpandey.com`. No build, no env vars.
- When `assets/site.css`, `site.js` or `analytics.js` change, bump the `?v=` number on their links in every HTML file, or phones keep the old copy.
- After pushing: `curl` the changed file on the live domain and look for the change.

## Unscroll site (Vercel)

- Git-connected static project; `vercel.json` sets `cleanUrls` (so `/privacy` serves `privacy.html`). No env vars.
- Fallback if a push does not build: `npx vercel deploy --prod` from the folder, or the Vercel connector's `create_deployment` with the git source.

## Bluff Club (Render, two services from one repo)

- **Page:** Render static site `bluff-club-site`. Build `npm ci && npm run build`, publish `dist/client`. Env: `VITE_SERVER_URL=https://play-bluffclub.harshpandey.com`, `NODE_VERSION=22`. The PostHog key is read at build time from `client/.env.production` (committed; public by design). Always on.
- **Game server:** Render web service `bluff-club` (Docker, free plan, Singapore). Env: `MODE=online` (from the Dockerfile), `PUBLIC_URL=https://bluffclub.harshpandey.com`. Health check at `/healthz`. Sleeps after about 15 minutes idle and takes about a minute to wake.
- **A push redeploys both, and the server redeploy ends every game in progress.** Confirm with Harsh first and check there are no rooms open.
- Render's free workspace allows two custom domains; both are used.
- Before pushing: `npm run typecheck`, `npm test`, `npm run build`.

## Algo Trading (GitHub Actions to a VPS)

- `.github/workflows/deploy.yml` runs on every push to `main`: it refuses if a trade is open, then connects to the server, pulls, runs `pnpm install --frozen-lockfile` and `pnpm build`, restarts the `algo-trading` service, and smoke-tests `/api/health`.
- Caddy terminates HTTPS in front of one Next.js process; state is in files on the server.
- Everything else (server layout, secrets, broker setup, manual deploy, migration playbook) is in that repo's `deployment.md`. Read it before any server work.

## Analytics dashboard (Vercel)

- Git-connected; Next.js 16. Domain `analytics.harshpandey.com`.
- Env vars (production, sensitive): `DASHBOARD_PASSWORD`, `SESSION_SECRET`, `POSTHOG_API_KEY`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_PRIVATE_KEY` (the key file's text with `\n` for line breaks).
- Changing an env var needs a redeploy to take effect: `npx vercel deploy --prod`, or push a commit.
- Before pushing: `npx tsc --noEmit`, `npm run lint`, `npm run build`.

## Pouch app (iOS, manual)

Two ways to ship, both run on the Mac and both documented step by step in that repo's `LAUNCH.md`:

- **Store release** (`LAUNCH.md` § 5): add the release notes entry in `src/lib/whatsNew.ts`, bump `ios.buildNumber` (and `version` for a feature release) in `app.json`, archive with Xcode, install and launch the build on a simulator, then sign and upload to App Store Connect and submit for review. Needed for anything native.
- **Over-the-air update** (`LAUNCH.md` § 6): EAS Update on channel `production`, for JavaScript and asset changes only. The runtime version equals `app.json` `version`, so the version must not change for an update. Rollback and staged rollout commands are there too.
- Gate for both: `npx tsc --noEmit`, `npm test`, a successful `expo export`, and the upgrade-path check if data code changed.
- As of 2026-12-23: `app.json` says version 1.7.1, build 12.

## Unscroll app (iOS, manual)

- `scripts/release.sh` on the Mac: optionally sets the version, stamps a timestamp build number into `project.yml`, regenerates the Xcode project with `xcodegen`, archives, exports and uploads to App Store Connect. `scripts/release.sh --no-upload` builds only. Then submit the build for review in App Store Connect.
- Signing uses a distribution certificate in a separate keychain outside the repo, and the App Store Connect API key in `~/.appstoreconnect/`.
- Four targets share the app group `group.com.harshpandey.unscroll`: the app, `Monitor`, `Shield`, `ShieldAction`.

## DNS for a new deployment

See [infrastructure.md](infrastructure.md). For Vercel: attach the domain to the project, then add the CNAME Vercel recommends plus a `_vercel` TXT verification value at Hostinger. For Render: add the custom domain in Render and a CNAME to the service's `onrender.com` name.
