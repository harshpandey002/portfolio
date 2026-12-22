# Portfolio

- **Live:** harshpandey.com (and www). **Repo:** `portfolio` (public). **Host:** Vercel, auto-deploys `main`.
- **Stack:** Next.js 12.3 pages router, React 18, Tailwind 3, framer-motion.

## Pages

- `/projects`: three sections. "Built with AI" (Pouch, Bluff Club, Unscroll, Algo Trading), "Built by hand" (everything from before AI could write code), and "Graveyard". Two-column grid on web, one on mobile; each card has a one-sentence summary and a More/Less toggle for the long description.
- `/apps`: published apps Harsh wants people to use. Currently Pouch, Bluff Club, Unscroll.
- Blog posts live in `blogs/`.

## How to change things

- Add or edit a project: `helper/projects.js`. Set `builtWith` to `"ai"` or `"hand"`; entries with neither go to the Graveyard. Covers are 1350x751 images in `public/`.
- Add an app to `/apps`: `helper/apps.js` (icon, title, platform, status, description, link, label).
- Nav links: `components/Header.jsx`.

## Decisions

- 2026-12-22: Projects split by how they were built, and a separate `/apps` page added, so visitors can find the apps meant for them without reading every project. Algo Trading stays off `/apps` because it is a private tool.

## Known noise

`next lint` shows one existing `react-hooks/exhaustive-deps` warning in `Header.jsx`, and the console an existing AnimatePresence warning. Neither is new.
