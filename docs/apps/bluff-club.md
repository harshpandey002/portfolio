# Bluff Club

A multiplayer bluffing party game (write fake answers, spot the truth), played on phones in the browser.

- **Status:** live. **Repo:** `bluff-club` (private).
- **Live:** bluffclub.harshpandey.com is the front page (a Render static site); play-bluffclub.harshpandey.com is the game server (a Render web service, Docker).
- **Stack:** Node, Fastify and Socket.IO on the server; React and Vite on the client; all TypeScript.

## Docs to read in that repo

`CLAUDE.md` (rules), `docs/ARCHITECTURE.md` (stack, layout, socket protocol, deployment), `docs/FEATURES.md` (every feature and rule, with a decision log), `README.md` (run, deploy, troubleshoot).

## Commands

`npm run dev`, `npm run typecheck`, `npm test`, `npm run build`, `npm run bots -- 3` (fake players for testing).

## Rules that matter most

- Run typecheck, tests and build after every change; add tests in `server/*.test.ts` for rule changes.
- Update `docs/FEATURES.md` (and its decision log), `docs/ARCHITECTURE.md` or `README.md` in the same commit as the change they describe.
- **Pushing to `main` redeploys production and ends any game in progress. Confirm with Harsh before pushing**, and check the server has no rooms open.
- The server is authoritative; never leak hidden information in a state snapshot; validate every socket input.
- Keep it original: its own name, look and questions.

## Things to know

- The game server is on Render's free plan and sleeps when idle. The first visit after a sleep shows "Shuffling the deck…" (or a 502) until it wakes; hit `/healthz` and wait for 200 before testing or taking screenshots.
- Analytics events: `player joined`, `game started`, `game finished`, plus page views. They go to their own PostHog project, separate from the other apps.
- The front page shows a "More apps by Harsh Pandey" link (hidden on the TV view).
