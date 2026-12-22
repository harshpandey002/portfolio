# Portfolio: the hub for every app

This repo is two things:

1. The portfolio site at harshpandey.com (Next.js 12, pages router, Tailwind 3, deployed on Vercel from `main`).
2. The control room for every app Harsh builds. Sessions opened here are expected to work on any of the apps, so the context for all of them lives in [`docs/apps/`](docs/apps/README.md).

## Start here

- [`docs/apps/README.md`](docs/apps/README.md): the list of apps, where each one's code lives and where it is hosted.
- One file per app in `docs/apps/` with status, stack, commands, deploy steps, rules and open work.
- [`docs/apps/infrastructure.md`](docs/apps/infrastructure.md): domains, DNS, hosting, analytics and accounts.
- [`docs/apps/new-app-checklist.md`](docs/apps/new-app-checklist.md): what to do when a new app is added.

Read the app's file before touching that app. Then read that repo's own `CLAUDE.md`, which is the authority for rules inside it; the files here are the cross-app summary.

## Working across repos

- On Harsh's Mac every repo is a sibling folder under `~/Code/`. Work in the app's own folder and commit there.
- In a cloud session only this repo is checked out. Clone the app's repo first (most are private). The iOS apps (Pouch, Unscroll) can be edited anywhere but only built and released from the Mac.
- When a page on the portfolio depends on another site (for example a landing page linking to `/apps`), ship the portfolio side first so links never 404.

## Keep this context current (required)

Whenever work in any app changes something a future session would need, update `docs/apps/` in the same piece of work and commit it here:

- a release, launch or status change
- a new feature area, a settled decision, or a rule Harsh states
- hosting, domains, DNS, analytics events or accounts changing
- a new app, or an app being retired

Record the why for decisions, with the date. Fix anything that has become wrong.

## This repo is public: what must never be written here

No passwords, API keys, tokens or private keys. No server IP addresses, account or project IDs, or key IDs. Write where a secret lives (for example "Vercel environment variable `POSTHOG_API_KEY`"), not its value. On the Mac, the sensitive identifiers are in Claude's local memory for this folder.

## Rules that apply everywhere

- Commit and push only when Harsh asks. Pushing to `main` deploys production in every repo.
- DNS: add or change only the record the task needs. Never touch the other records on harshpandey.com.
- Browser automation uses `chrome-devtools-axi` with `CHROME_DEVTOOLS_AXI_AUTO_CONNECT=1`.
- Write user-facing copy in plain language. No em dashes.

## Portfolio site notes

- Projects are data in `helper/projects.js` (`builtWith: "ai" | "hand"`, a one-sentence `summary`); published apps for the `/apps` page are in `helper/apps.js`.
- Tailwind tokens and the `mobile:` / `tablet:` max-width screens are in `tailwind.config.js`; motion variants in `helper/animate.js`.
- Visits are counted with PostHog in cookieless mode (`helper/analytics.js`).
- Check with `npm run dev` and `npx next lint` before pushing.
