# Unscroll

An iPhone app blocker.

- **Status:** coming soon. The app is registered in App Store Connect (bundle ID `com.harshpandey.unscroll`, version 1.0) but not yet released.

## App (`unscroll` repo, private)

- **Where:** `~/Code/unscroll` on the Mac. In git since 2026-12-23; before that the code existed only on the Mac. Build output (`build/`) and the landing page folder (`site/`, its own repo) are ignored.
- Building and releasing need Xcode on a Mac, so cloud sessions can read and edit the code but cannot build it.
- **Stack:** native SwiftUI using Apple's Screen Time frameworks (FamilyControls, DeviceActivity, ManagedSettings). Targets: `Unscroll` (app), `Monitor`, `Shield`, `ShieldAction` (extensions), `Shared`. The Xcode project is generated from `project.yml`.
- **Scripts (`scripts/`):** `release.sh` (build and upload), `screenshots.sh` (store screenshots), `asc.py` (signed App Store Connect API calls), `review_contact.py`. Store assets are in `store/`.
- **Analytics:** none in the app by choice; usage numbers come from App Store Connect only.

## Landing page (`unscroll-site` repo, private)

- **Where:** `~/Code/unscroll/site` (its own git repo inside the app folder). **Live:** unscroll.harshpandey.com on Vercel, auto-deploys `main`. Plain HTML; `vercel.json` only turns on clean URLs.
- **Pages:** `index.html`, `privacy.html`.
- Ends with a launch section whose receipt design Pouch's pricing section copies.
- Analytics events: `story_locked`, `habits_completed`, `receipt_seen`, plus page views. The script is inline at the end of `index.html` and keeps nothing in the browser.
- One push (2026-12-22) did not trigger a Vercel build and had to be deployed by hand; nothing was misconfigured and later pushes deployed normally. If it happens again, deploy with `vercel deploy --prod` from the folder.

## At launch

- Change the status on the portfolio (`helper/projects.js`, `helper/apps.js`) and link the App Store page.
- The dashboard's App Store section already asks Apple for Unscroll's reports; check it shows numbers.
