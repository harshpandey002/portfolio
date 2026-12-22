export const projects = [
  {
    image: "juice-cover.png",
    title: "JuiceXP",
    builtWith: "hand",
    summary:
      "A fan-engagement and rewards platform for live events: quests, prizes, workspaces and operator dashboards in one TypeScript monorepo.",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Sentry",
      "AWS",
      "Capacitor",
      "Vitest",
    ],
    url: {
      label: "juicelabs.io",
      link: "https://juicelabs.io",
    },
    description: [
      "A production fan-engagement and rewards platform for live events, built inside a TypeScript monorepo spanning a Next.js server, operator dashboard, mobile/Capacitor app, super-admin, shared core/react packages, CLI tooling, API docs, and product docs.",
      "I worked across workspace and market flows, quest and prize systems, affiliate codes, redemption/refund paths, venue show-board UX, scheduled notifications, API payloads, and production reliability around Prisma transactions, tests, Sentry-backed observability, and AWS-backed infrastructure.",
    ],
  },
  {
    image: "roost-cover.png",
    title: "Roost",
    builtWith: "hand",
    summary:
      "A shipped iOS social food app for finding restaurants, saving wishlists, posting reviews and following other foodies.",
    skills: [
      "Expo",
      "React Native",
      "TypeScript",
      "Google Places",
      "Prisma",
      "PostgreSQL",
      "Express",
      "Zustand",
      "UploadThing",
      "Expo Notifications",
    ],
    url: {
      label: "App Store",
      link: "https://apps.apple.com/us/app/roost-v2/id6743691245",
    },
    description: [
      "A shipped iOS food-discovery and social restaurant app for finding nearby and trending places, saving a wishlist, rating and reviewing restaurants, uploading photos, building a foodie profile, and following other users.",
      "I built the Expo Router mobile app with React Native, TypeScript, NativeWind, location/reverse-geocoding flows, Google Places/Maps integrations, SecureStore-backed auth, push notifications, UploadThing media uploads, Zustand state, and a bundled Express + Prisma + PostgreSQL backend for users, follows, restaurants, saved places, OTP auth, and notifications.",
    ],
  },
  {
    image: "pouch-cover.png",
    title: "Pouch",
    builtWith: "ai",
    summary:
      "A minimalist iPhone expense tracker with local-first storage, groups, budgets and insights.",
    skills: [
      "Expo",
      "React Native",
      "TypeScript",
      "SQLite",
      "Drizzle",
      "RevenueCat",
      "Zustand",
    ],
    url: {
      label: "pouch.harshpandey.com",
      link: "https://pouch.harshpandey.com",
    },
    description: [
      "A minimalist, mobile-first expense tracker designed around fast entry, local-first persistence, and a warm consumer-product feel. The app supports categories, tags, spending groups, budgets, calendar views, card-based insights, CSV export, onboarding, and a 60-day trial flow.",
      "I built the app with Expo Router, strict TypeScript, NativeWind, Zustand domain stores, SQLite + Drizzle for typed local data, Reanimated/Gesture Handler interactions, SVG charts, and RevenueCat subscription plumbing with a development fallback for local testing.",
    ],
  },
  {
    image: "bluffclub-cover.png",
    title: "Bluff Club",
    builtWith: "ai",
    summary:
      "A bluffing party game played in phone browsers: write a fake answer, fool your friends and spot the real one.",
    skills: ["React", "TypeScript", "Fastify", "Socket.IO", "Vite", "Docker"],
    url: {
      label: "bluffclub.harshpandey.com",
      link: "https://bluffclub.harshpandey.com",
    },
    description: [
      "A party game for 2 to 12 players where everyone answers the same question in secret, then votes on which answer is real. It runs online with 4-letter room codes or offline on one Wi-Fi network, with trivia decks, \"about you\" decks, decks for two, custom decks, a secret mode and a big-screen view for a TV.",
      "The server is authoritative: one Node process runs Fastify and Socket.IO, keeps every room in memory, and sends each player a snapshot that hides who wrote which answer until the results. There are no accounts; a seat is a random id in the browser, so a reload or a dropped connection puts you straight back in the game.",
    ],
  },
  {
    image: "unscroll-cover.png",
    title: "Unscroll",
    builtWith: "ai",
    status: "Coming soon",
    summary:
      "An iPhone screen time limit that locks the apps you choose when the day's minutes run out, and lets you earn more by finishing your habits.",
    skills: ["Swift", "SwiftUI", "FamilyControls", "DeviceActivity", "ManagedSettings"],
    url: {
      label: "unscroll.harshpandey.com",
      link: "https://unscroll.harshpandey.com",
    },
    description: [
      "A screen time limiter with no snooze button. You pick the apps and a number of minutes a day; when the minutes are gone the apps lock until midnight, unless you tick off the habits you set for yourself and earn more time.",
      "A native SwiftUI app built on Apple's Screen Time frameworks, with separate extensions for monitoring usage, drawing the lock screen and handling its buttons. Limits can be lowered at any time but only raised from the next day, and a strict mode stops the app from being deleted.",
    ],
  },
  {
    image: "algo-cover.png",
    title: "Algo Trading",
    builtWith: "ai",
    summary:
      "A single-user options execution desk for Zerodha Kite with live charts, risk-based sizing and a server-side order engine.",
    status: "Actively maintained",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Kite Connect",
      "SSE",
      "Zustand",
      "Jotai",
      "Sentry",
    ],
    url: {
      label: "Private project",
    },
    description: [
      "A single-tenant options execution desk for Zerodha Kite Connect. The product focuses on one-trade-at-a-time execution: live tick streams, authoritative candle sync, option-chain selection, risk-based sizing previews, armed limit entries, protective stop-loss placement, trail-to-breakeven, and ours-only square-off flows.",
      "The most important engineering work lives server-side: frozen anchor candles, synthetic stop-limit triggers, durable active-trade state on disk, order-update reconciliation, Kite WebSocket fan-out over SSE, structured logging, Sentry instrumentation, and deployment safeguards that prevent shipping while a trade is active.",
    ],
  },
  {
    image: "forecast-cover.png",
    title: "Forecast Dashboard",
    summary:
      "A Discord server dashboard for running AI-generation campaigns, tracking credits and exporting analytics.",
    skills: [
      "Next.js",
      "TypeScript",
      "Discord API",
      "Prisma",
      "Jotai",
      "TanStack Table",
      "Tailwind CSS",
    ],
    url: {
      label: "Private project",
    },
    description: [
      "A Discord server dashboard for running AI-generation campaigns, managing guild onboarding, choosing admin channels, checking bot permissions, tracking generation credits, and exporting campaign analytics.",
      "I built Discord workflow automation for campaign messages, voting and leaderboard threads, contest persistence, permissions checks, server analytics, and admin-facing dashboards with tables, filters, and dark-mode UI.",
    ],
  },
  {
    image: "shadcn-theme-cover.png",
    title: "shadcn Theme Generator",
    builtWith: "hand",
    summary:
      "Generates light and dark shadcn/ui theme variables from one base color, with a live component preview.",
    skills: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Jotai",
    ],
    url: {
      label: "shadcn-theme.vercel.app",
      link: "https://shadcn-theme.vercel.app",
    },
    description: [
      "A public theme-generation tool for shadcn/ui projects. Users choose a base color, tune saturation and lightness, preview the theme across real UI components, switch dark mode, and copy ready-to-use CSS variables.",
      "The generator converts hex colors to HSL, derives complete light and dark token sets, applies them live with CSS variables, and renders a practical component gallery so developers can judge the theme before copying it.",
    ],
  },
  {
    image: "numa-cover.png",
    title: "Numa Swap Interface",
    builtWith: "hand",
    summary:
      "A Web3 swap interface for minting NUMA with rETH and redeeming it back on Arbitrum.",
    skills: ["Next.js", "TypeScript", "wagmi", "viem", "Jotai", "Tailwind CSS"],
    url: {
      label: "numa-beta.vercel.app",
      link: "https://numa-beta.vercel.app",
    },
    description: [
      "A Web3 swap interface for minting NUMA with rETH and redeeming rETH by burning NUMA. The UI handles wallet connection, Arbitrum network switching, live balances, allowance checks, approval transactions, confirmation states, and transaction success flows.",
      "The app reads vault simulation data directly from contracts, refetches pricing data, computes displayed NUMA/rETH estimates, and protects users from protocol limits by warning when a single transaction exceeds the vault threshold.",
    ],
  },
  {
    image: "dopp.png",
    title: "Crowdfunding Dapp",
    builtWith: "hand",
    summary:
      "A dapp for raising and donating funds to campaigns, paid in Goerli Ether.",
    skills: ["Solidity", "Thirdweb", "TypeScript", "Tailwind CSS", "Next.js"],
    url: {
      label: "dopp.vercel.app",
      link: "https://dopp.vercel.app/",
    },
    description: [
      "Designed and Developed this Dapp where users can raise or donate funds to different campaigns of their choice. Payments are done in Goerli Ether.",
    ],
  },
  {
    image: "openriver.png",
    title: "OpenRiver",
    builtWith: "hand",
    summary:
      "An NFT marketplace built on thirdweb contracts and the Moralis API, with no backend.",
    skills: ["Next.js", "Thirdweb", "Moralis"],
    url: {
      label: "openriver-thirdweb.vercel.app",
      link: "https://openriver-thirdweb.vercel.app/",
    },
    description: [
      "NFT Marketplace developed using thirdweb SDK & pre-built contracts and Moralis web3 API without any backend or Baas.",
    ],
  },
  {
    image: "blocktrain.png",
    title: "BlockTrain",
    builtWith: "hand",
    summary:
      "An education platform for learning Web3 and blockchain through articles, tutorials and courses.",
    skills: ["Next.js", "Firebase"],
    url: {
      label: "blocktrain.info",
      link: "https://blocktrain.info",
    },
    description: [
      "An educational platform where users can learn everything they need to know about Web3 and Blockchain with a series of articles, in-depth tutorials, structured courses and complete project guides.",
    ],
  },
  {
    image: "hexabug.png",
    title: "HexaBug",
    summary:
      "A bug bounty platform where security researchers report vulnerabilities and get rewarded for valid ones.",
    skills: ["React", "Auth0"],
    url: {
      label: "Private project",
    },
    description: [
      "A bug bounty platform, where security researchers can report security vulnerabilities in organization's web or mobile applications and get rewarded in case of valid submission.",
      "My role in the project was to design and develop front-end of the application. HexaBug uses Auth0 to authenticate users and has sophisticated features like Jira/Slack integration, custom markdown syntax, secure embeddable forms, and more.",
    ],
  },
  {
    title: "LockWars",
    summary:
      "A fantasy sports mobile app with lobbies, lineups, wallet flows and realtime chat.",
    skills: [
      "Expo",
      "React Native",
      "TypeScript",
      "Firebase",
      "Socket.io",
      "Zustand",
      "Jotai",
    ],
    url: {
      label: "Private project",
    },
    description: [
      "A fantasy sports mobile application spanning auth, multi-step signup, lobbies, lineups, player cards, matchup rooms, promotions, token-shop screens, wallet deposit/withdraw flows, and realtime chat.",
      "The app combines Expo Router, NativeWind, Firebase services, socket-driven lobby and lineup contexts, typed API clients, shared server/client event types, Zustand slices, Jotai atoms, and separate server-side Prisma code for backend state.",
    ],
  },
  {
    image: "tradebook.png",
    title: "TradeBook",
    builtWith: "hand",
    summary:
      "A trade journal for intraday traders to review their trades and control risk per trade.",
    skills: ["Next.js", "MongoDB"],
    url: {
      label: "tradebook.vercel.app",
      link: "https://tradebook.vercel.app/",
    },
    description: [
      "A full-stack Trade Journaling Application for intraday traders to review their trades from different trading platforms, which will help them control their risk per trade and keep track of their progress.",
    ],
  },
  {
    image: "story.png",
    title: "Story",
    builtWith: "hand",
    summary:
      "A minimal note-taking app with a rich text editor and smooth transitions.",
    skills: ["React", "Redux", "React Quill", "Framer Motion"],
    url: {
      label: "react-medium.netlify.app",
      link: "https://react-medium.netlify.app/",
    },
    description: [
      "A Basic Note taking application, implemented with react-quill rich text editor. This application is very minimalistic in design with smooth transitions and animations with framer-motion. Redux is being used for state management.",
    ],
  },
];
