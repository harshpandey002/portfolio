# Algo Trading

A private, single-user options trading desk for Zerodha Kite.

- **Status:** live and used with real money. **Repo:** `algo-trading` (private). **Live:** trading.harshpandey.com.
- **Host:** a Hostinger VPS (Ubuntu, Caddy in front of one Next.js process), deployed by GitHub Actions on every push to `main`.
- **Stack:** Next.js, pnpm (pinned to 10.27.0; do not bump). There is no test suite; verification is `pnpm build` plus smoke-testing the deployed UI.

This repo is public, so the trading rules and server details are deliberately not repeated here.

## Before touching it

Read, in that repo: `CLAUDE.md` (the trade rules are a load-bearing spec), `README.md` (feature map and broker gotchas) and `deployment.md` (the server, networking and CI, with the reasons for each choice).

## Rules that matter most

- A mistake here loses real money. Change sizing, level or order logic only when asked, and re-read the spec in `CLAUDE.md` first.
- The VPS exists for this app. Do not host other things on it.
- Never touch the `trading` DNS record while working on anything else.
- It appears on the portfolio's `/projects` page only, never on `/apps`.
