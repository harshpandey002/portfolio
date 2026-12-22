# Adding a new app

1. **Repo:** create it under `harshpandey002` (private unless there is a reason), cloned to `~/Code/<name>`. Give it a `CLAUDE.md` with commands, the checks to run and its rules.
2. **Hosting and domain:** pick a subdomain of harshpandey.com, deploy, and add the DNS record (see [infrastructure.md](infrastructure.md)). Add only the new record.
3. **Analytics:** send page views and the few events that matter to PostHog (the "Apps & Sites" project unless it needs its own). Use cookieless mode on websites.
4. **Dashboard:** add or extend a saved PostHog endpoint so the new host or events are returned, then add a section in `analytics-dashboard/app/page.tsx`. For an iOS app, also add it to `STORE_APPS` and switch on its App Store analytics reports.
5. **Portfolio:** add it to `helper/projects.js` (with `builtWith`), and to `helper/apps.js` if the public should use it. Add a 1350x751 cover and an icon to `public/`.
6. **Cross-links:** add a "More apps" link to `https://harshpandey.com/apps` (new tab) on its landing page.
7. **This folder:** add `docs/apps/<name>.md`, a row in [README.md](README.md), and any new DNS or hosting facts to [infrastructure.md](infrastructure.md).
