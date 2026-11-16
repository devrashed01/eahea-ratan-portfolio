// ---------------------------------------------------------------------------
// Single source of truth for everything on the site. Edit here, not in JSX.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Eahea Ratan',
  first: 'Eahea',
  last: 'Ratan',
  initials: 'ER',
  role: 'Senior Frontend Engineer',
  stackLine: 'React · TypeScript · Next.js',
  location: 'Dhaka, Bangladesh',
  timezone: 'Asia/Dhaka',
  openTo: 'Open to remote roles worldwide, or remote / on-site in Bangladesh',
  email: 'devrashed01@gmail.com',
  phone: '+880 1616 021140',
  cvUrl: `${import.meta.env.BASE_URL}Eahea-Ratan-CV.pdf`,
  socials: [
    { label: 'GitHub', handle: 'devrashed01', href: 'https://github.com/devrashed01' },
    { label: 'LinkedIn', handle: 'in/eahearatan', href: 'https://www.linkedin.com/in/eahearatan' },
    { label: 'ThemeForest', handle: 'codexfusion', href: 'https://themeforest.net/user/codexfusion' },
  ],
  summary:
    'Frontend engineer with 9+ years building production web apps in React, Next.js and TypeScript. Currently Software Engineer II at Strativ AB, building a multi-tenant booking SaaS used by operators across Europe. I lead features from API contract to release, review code, mentor developers, and build the internal tools and AI-assisted workflows that take repetitive work off the whole team.',
}

export const stats = [
  { value: 9, suffix: '+', label: 'years shipping production frontends' },
  { value: 830, suffix: '+', label: 'commits on a live multi-tenant booking SaaS since 2025' },
  { value: 4, suffix: '', label: 'native macOS apps I build and ship solo' },
  { value: 325, suffix: '+', label: 'sales of my ThemeForest template, rated 5.0' },
]

export interface Role {
  hash: string
  title: string
  company: string
  place: string
  start: string
  end: string
  year: number
  tags: string[]
  points: string[]
}

export const career: Role[] = [
  {
    hash: 'a9f3c21',
    title: 'Software Engineer II (Frontend)',
    company: 'Strativ AB',
    place: 'Dhaka · team in Sweden',
    start: 'May 2024',
    end: 'Present',
    year: 2024,
    tags: ['React', 'TypeScript', 'React Query', 'Ant Design', 'Lead', 'AI tooling'],
    points: [
      'Lead features end to end — API contract to release — across a multi-tenant tour & transport booking SaaS: admin dashboard, embeddable booking widget and tour customer portal (830+ commits).',
      'Shipped the Gift Card Widget end to end and extended waitlist booking logic across the admin app and booking widget.',
      'Built timetable and shuttle-transfer modules against the real API, with PDF export and import.',
      'Built and maintain a reusable component library; improved Core Web Vitals and fixed WCAG issues on customer-facing pages.',
      'Traced and fixed a Sentry-flagged production RangeError in the customer portal; built UI against mock APIs so frontend work never waited on the backend.',
      'Own frontend architecture decisions, review pull requests, and mentor and onboard new developers.',
      'Rolled out AI-assisted development across projects: agent rule files, a codebase knowledge graph, an AI pre-commit code-review hook and standups generated automatically from Jira.',
    ],
  },
  {
    hash: '7c0de42',
    title: 'Frontend Software Engineer',
    company: 'NexusLab',
    place: 'Mirpur DOHS, Dhaka',
    start: 'Feb 2022',
    end: 'Apr 2024',
    year: 2022,
    tags: ['Next.js', 'Web3', 'Material UI', 'Tailwind'],
    points: [
      'Built frontend applications for crypto and blockchain clients with React, Next.js, TypeScript, Material UI and Tailwind CSS.',
      'Shipped Next.js apps on the App Router and Server Components for international businesses, focused on secure, responsive UI.',
    ],
  },
  {
    hash: 'f2e1b08',
    title: 'Freelance Frontend Developer',
    company: 'Upwork',
    place: 'Remote',
    start: 'Oct 2021',
    end: 'Jan 2022',
    year: 2021,
    tags: ['React', 'Freelance', 'Startup'],
    points: [
      'Delivered frontend projects for international clients on Upwork.',
      'Built the frontend for an early-stage startup whose main client was a large overseas youth football academy.',
    ],
  },
  {
    hash: '3b8d5e9',
    title: 'Senior Frontend Software Developer',
    company: 'ItechSoft Solutions',
    place: 'Khulna, Bangladesh',
    start: 'May 2018',
    end: 'Sep 2021',
    year: 2018,
    tags: ['Team lead', 'React', 'Next.js', 'Envato'],
    points: [
      'Led and mentored a team of frontend developers, owning code reviews and delivery for client projects.',
      'Built React and Next.js applications for top clients, including products sold on the Envato marketplace.',
      "Moved the team's stack toward React, Next.js and Node.js.",
    ],
  },
  {
    hash: 'c0d3f05',
    title: 'Freelance Developer & ThemeForest Author',
    company: 'Self-employed · codexfusion',
    place: 'Remote',
    start: 'Nov 2017',
    end: 'May 2018',
    year: 2017,
    tags: ['HTML5', 'Templates', 'Product'],
    points: [
      'Delivered frontend projects for international clients on PeoplePerHour.',
      'Built and sold HTML5 templates on ThemeForest, with documentation and buyer support for each.',
      'Rokstar, a one-page portfolio template, passed 325 sales with a 5.0 buyer rating.',
    ],
  },
  {
    hash: '1n1t000',
    title: 'Frontend Developer',
    company: 'Bytecode Digital Marketing Firm',
    place: 'Gulshan-1, Dhaka',
    start: 'May 2017',
    end: 'Nov 2017',
    year: 2017,
    tags: ['First commit'],
    points: ['Built responsive marketing websites and landing pages for clients of a digital marketing agency — where it all started.'],
  },
]

export const education = [
  { degree: 'BSc in Computer Science & Engineering (final year, thesis on AI traffic control)', school: 'World University of Bangladesh', when: 'Apr 2023 – Present' },
  { degree: 'Diploma in Computer Engineering', school: 'Saic Institute of Management & Technology', when: '2012 – 2017' },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript (ES2023)', 'HTML5', 'CSS3', 'Swift', 'Go'] },
  {
    group: 'Frontend',
    items: ['React', 'Next.js (App Router, RSC)', 'TanStack Query', 'Redux', 'Zustand', 'React Hook Form', 'Zod', 'Ant Design', 'Material UI', 'Tailwind CSS', 'Vite'],
  },
  { group: 'Quality', items: ['Core Web Vitals', 'Bundle & render optimization', 'WCAG', 'Jest', 'Vitest', 'Testing Library', 'Playwright', 'Cypress', 'Storybook'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'MongoDB', 'SQLite', 'REST APIs'] },
  { group: 'Tooling', items: ['Git (worktrees, hooks)', 'GitHub Actions', 'Vercel', 'Jira', 'Sentry', 'Figma', 'Chrome Extensions API'] },
  { group: 'AI-assisted dev', items: ['Claude Code', 'Cursor', 'Codex', 'Agent rule files (CLAUDE.md)', 'LLM context tooling'] },
]

export interface Project {
  slug: string
  name: string
  kind: string
  year: string
  stack: string[]
  blurb: string
  details: string[]
  links?: { label: string; href: string }[]
}

export const flagships = {
  workpilot: {
    name: 'WorkPilot',
    tagline: 'Your workday, remembered.',
    kind: 'Native macOS app · public beta',
    year: '2026',
    stack: ['Swift', 'SwiftUI', 'AppKit', 'SQLite', 'Keychain', 'Apple Intelligence', 'Claude CLI'],
    blurb:
      'The timesheet that fills itself in. WorkPilot quietly records commits, branches, pull requests, meetings and Jira activity into an on-device work memory — then writes worklogs, standups and sprint views from real evidence.',
    facts: [
      { k: '43.6k', v: 'lines of Swift' },
      { k: 'v0.35', v: 'shipped, self-updating' },
      { k: '6', v: 'integrations' },
      { k: '0', v: 'servers — all on-device' },
    ],
    details: [
      'Suggests hours per ticket with comments drawn from your own commit messages — nothing hits Jira until you confirm.',
      '“Fix my wording” runs Apple’s on-device model and rejects any rewrite that changes numbers, ticket keys, links or names.',
      'Integrates GitHub, Bitbucket, Jira, Google Calendar (loopback OAuth + PKCE), Slack and an Odoo ERP over JSON-RPC.',
      'Self-updater with no Developer ID: reads a latest.json manifest, verifies SHA-256, swaps its own bundle.',
      'Built with SwiftPM and shell scripts, no Xcode project. Secrets live in the Keychain; file contents are never read.',
      'Shipped with its own landing site and a 49-second launch film rendered frame-by-frame from HTML via headless Chrome + ffmpeg.',
    ],
    links: [
      { label: 'Website', href: 'https://devrashed01.github.io/workpilot/' },
      { label: 'Releases', href: 'https://github.com/devrashed01/workpilot-releases' },
    ],
  },
  agentboy: {
    name: 'AgentBoy',
    tagline: 'Every Claude Code agent, one glance away.',
    kind: 'Native macOS app',
    year: '2026',
    stack: ['SwiftUI', 'AppKit', 'Unix sockets', 'Claude Code hooks'],
    blurb:
      'A floating pill at the top of the Mac screen that shows every running Claude Code session — working, thinking, waiting, done — plus live usage limits. Answer an agent’s questions and permission prompts inline, without switching to the terminal.',
    facts: [
      { k: '12k', v: 'lines of Swift, zero deps' },
      { k: '~8ms', v: 'fail-safe hook exit' },
      { k: '60fps', v: 'film-tested UI' },
    ],
    details: [
      'A helper binary forwards Claude Code hook events to the app over an owner-only Unix socket.',
      'Fails safe: if the app isn’t running the hook exits in ~8 ms and Claude Code behaves normally.',
      'Backs up settings.json before connecting and restores it byte-for-byte on disconnect.',
      'A debug “film” mode records every UI transition at 60 fps and fails the run on any snap or jump.',
    ],
    links: [
      { label: 'Website', href: 'https://devrashed01.github.io/agentboy/' },
      { label: 'Releases', href: 'https://github.com/devrashed01/agentboy-releases' },
    ],
  },
  wk: {
    name: 'wk',
    tagline: 'Every branch and Claude session, one keystroke away.',
    kind: 'macOS app + CLI · open source',
    year: '2026',
    stack: ['Go', 'SwiftUI', 'FSEvents', 'NDJSON', 'cmux', 'Claude Code', 'GitHub / Bitbucket / Jira APIs', 'Homebrew'],
    blurb:
      'A menu-bar switcher for repos, branches, git worktrees and the Claude Code session behind each. With five branches, three repos and a dozen Claude sessions on the go, press ⌥Space, type a ticket or branch, hit ↵ — and you are back in that task with its Claude session, dev server and git pane, exactly where you left it.',
    facts: [
      { k: '8.5k', v: 'lines of Go core' },
      { k: '6.4k', v: 'lines of SwiftUI' },
      { k: '~40 MB', v: 'idle, no polling' },
      { k: 'MIT', v: 'curl or Homebrew install' },
    ],
    details: [
      'One worktree per task: .env files copied, dependencies installed, and a server | claude | git layout opened in cmux.',
      'Finds every Claude session across repos and shows its size and rough resume cost in tokens before you open it.',
      'PR state and checks from GitHub and Bitbucket, Jira status per branch, and alerts when checks fail or a PR merges.',
      'Safe cleanup of merged branches (squash merges included), gone remotes and orphaned sessions. Unpushed work needs the branch name typed to delete.',
      'Go core does the work; the SwiftUI app is a thin client over NDJSON. Every action is also in the CLI with --json output.',
      'Ships with its own site, an 80-second tour video, a checksum-verified install script and a Homebrew tap.',
    ],
    links: [
      { label: 'Website', href: 'https://devrashed01.github.io/wk/' },
      { label: 'Code', href: 'https://github.com/devrashed01/wk' },
    ],
  },
  rentpin: {
    name: 'RentPin',
    tagline: 'Never lose a house again.',
    kind: 'iPhone & Android app',
    year: '2026',
    stack: ['Swift', 'SwiftUI', 'Apple Vision', 'Kotlin', 'ML Kit', 'OpenStreetMap / OpenFreeMap'],
    blurb:
      'A private map of the to-let gates you photograph while house hunting on foot. In Dhaka you snap signs on gates, then can’t remember which house was where — RentPin turns those photos into pins and reads the phone number off the sign for you.',
    facts: [
      { k: '2', v: 'native apps: iPhone + Android' },
      { k: '9k', v: 'lines of Swift + Kotlin' },
      { k: '1 tap', v: 'to save a gate' },
      { k: '0', v: 'accounts or tracking' },
    ],
    details: [
      'One tap at the gate saves the photo with its location; on-device text recognition (Vision on iPhone, ML Kit on Android) reads the number.',
      'Track status, rent, service charge, rooms and features like line gas, lift or parking; call or get directions in one tap.',
      'Share one house or many to a family group chat as picture cards with photos, details and map links.',
      'Import old photos and they land on the map from their saved location.',
      'Both apps follow the same design rules and share one backup format. The Android map uses OpenFreeMap, so no Google account or API key.',
    ],
    links: [
      { label: 'Website', href: 'https://devrashed01.github.io/rentpin/' },
      { label: 'Android download', href: 'https://github.com/devrashed01/rentpin/releases' },
    ],
  },
}

export const projects: Project[] = [
  {
    slug: 'booking-saas',
    name: 'Tour & transport booking SaaS',
    kind: 'Production · Strativ',
    year: '2025–',
    stack: ['React 19', 'TypeScript', 'TanStack Query', 'Redux Toolkit', 'Ant Design', 'i18next', 'Vitest'],
    blurb: 'Multi-tenant booking platform for European operators: admin panel, embeddable booking widget, gift-card widget, customer portal.',
    details: [
      '560+ commits on the admin frontend and 270+ on the embeddable booking widget.',
      'Timetable and shuttle-transfer modules wired to the real API, with PDF export and import.',
      'Gift Card Widget shipped end to end; waitlist logic extended across admin and widget.',
    ],
  },
  {
    slug: 'mission-mirpur',
    name: 'Mission Mirpur',
    kind: 'Browser game · 3D',
    year: '2026',
    stack: ['Three.js', 'Rapier physics', 'Vite', 'Node.js', 'WebSockets', 'OpenStreetMap'],
    blurb: 'An arcade driving game set in a stylised Mirpur, Dhaka. Drive a jeep through real streets, knock rickshaws off the road and set off chain reactions.',
    details: [
      'About 2.4 × 3.2 km of real Mirpur 10–12 and Pallabi built from OpenStreetMap: roads, building shapes, lakes and the MRT-6 viaduct with its stations.',
      'Missions and free roam, live left-hand traffic, pedestrians, and auto graphics quality that steps down when the frame rate drops.',
      'Online multiplayer through a small Node relay on Render. 240+ commits, ~20k lines of JavaScript.',
    ],
  },
  {
    slug: 'reviewready',
    name: 'ReviewReady',
    kind: 'Native macOS app · AI',
    year: '2026',
    stack: ['SwiftUI', 'Claude Code CLI', 'Bitbucket API', 'git worktrees'],
    blurb: 'Makes every pull request easier to review. Authors get a pre-flight check before shipping; reviewers get findings, a guided tour of the diff and inline threads.',
    details: [
      'AI runs through the local Claude Code CLI, so there is no API key: it drafts commit messages, PR descriptions and review replies.',
      'Runs a repo’s own Claude Code skills read-only on a branch or PR in a temporary worktree, and merges their findings in.',
    ],
  },
  {
    slug: 'penfight',
    name: 'Pen Fight',
    kind: 'Multiplayer web game · PWA',
    year: '2026',
    stack: ['TypeScript', 'Rapier2D (WASM)', 'PixiJS', 'Colyseus', 'pnpm monorepo'],
    blurb: 'The school-desk game, for the web: flick your pen, knock the others off the table, be the last pen standing.',
    details: [
      'Deterministic physics core shared by browser and server; offline vs AI (three levels), pass & play, and online 1v1 by room code.',
      'LAN mode prints a QR code so colleagues on the same Wi-Fi can join with no accounts. Reconnects and forfeits handled.',
    ],
  },
  {
    slug: 'parar-bazar',
    name: 'Parar Bazar',
    kind: 'Web app · e-commerce',
    year: '2026',
    stack: ['React', 'Vite', 'Supabase', 'Leaflet', 'OpenStreetMap'],
    blurb: 'A mobile-first neighbourhood grocery shop: compare four shops, or just write or photograph your bazar list, pick a slot and pay on delivery.',
    details: [
      'Search in Bangla, English and Banglish (“peyaj” finds পেঁয়াজ), one-tap reorder, price-drop badges and recipes that scale by people.',
      'Supabase for catalog, orders, admin auth and photos; runs on sample data with WhatsApp ordering when no keys are set.',
    ],
  },
  {
    slug: 'inputlock',
    name: 'InputLock',
    kind: 'macOS utility · open source',
    year: '2026',
    stack: ['Swift', 'CGEventTap', 'LocalAuthentication', 'IOKit'],
    blurb: 'A stealth keyboard and mouse lock for macOS. ⌃⌥⌘L and the screen keeps playing, but input does nothing until you unlock with Touch ID or your password.',
    details: ['Blocks hot corners, gestures and media keys; keeps the display awake; a watchdog re-arms the event tap. One tiny binary, no network. MIT.'],
    links: [{ label: 'Code', href: 'https://github.com/devrashed01/InputLock' }],
  },
  {
    slug: 'takarhisab',
    name: 'Takar Hisab',
    kind: 'iOS app · personal finance',
    year: '2026',
    stack: ['Swift', 'SwiftUI', 'XcodeGen'],
    blurb: 'My personal money app: bank accounts, bKash/Nagad wallets, investments, loans and daily spending in taka, in a glassy “Aurora” design.',
    details: ['Built for my own daily use, so I always know where the money goes.'],
  },
  {
    slug: 'companion',
    name: 'Companion',
    kind: 'iOS app · on-device AI',
    year: '2026',
    stack: ['SwiftUI', 'Apple Foundation Models', 'UserNotifications', 'CoreLocation'],
    blurb: 'A calm, private life companion: reminders for Salah, meals, routines and plans, answered with Done / Later / Skip — and it learns from your answers.',
    details: [
      'Plans reminders from location, prayer times and weather; on-device AI with a rule-based fallback.',
      'Everything it has learned is listed in Settings and every change can be undone. No account, no server.',
    ],
  },
  {
    slug: 'traffic',
    name: 'AI-Driven Traffic Control',
    kind: 'Computer vision · thesis',
    year: '2026',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'pytest'],
    blurb: 'Detects vehicles across multiple lane feeds and sets green-light time by lane density. Emergency vehicles get an immediate green.',
    details: ['Fine-tuning pipeline on the UA-DETRAC dataset, with mAP / precision / recall evaluation.', 'CSV/JSON analytics with matplotlib reports, backed by 22 pytest tests.'],
  },
  {
    slug: 'handctl',
    name: 'handctl',
    kind: 'macOS · gesture control',
    year: '2026',
    stack: ['Python', 'MediaPipe', 'OpenCV', 'Quartz'],
    blurb: 'Control your Mac with your hands through the webcam: fist for Mission Control, ✌️ for a screenshot, swipes to switch desktops.',
    details: ['Hold-to-fire debouncing and two-hand support.', 'Runs fully on-device on Apple Silicon.'],
  },
  {
    slug: 'futsal',
    name: 'Futsal Formation Builder',
    kind: 'Web app · live',
    year: '2026',
    stack: ['React 19', 'TypeScript', 'Vite 8'],
    blurb: 'A visual tactics board: 3D-tilted pitch, jersey tokens, squad sheets, drawing layer, zoom, local saves and export to image.',
    details: ['Built and deployed in a day.'],
    links: [{ label: 'Live', href: 'https://futsal-formation-builder.vercel.app' }],
  },
  {
    slug: 'modheader',
    name: 'Mod Header',
    kind: 'Chrome extension · MV3',
    year: '2026',
    stack: ['Manifest V3', 'declarativeNetRequest', 'TypeScript'],
    blurb: 'A privacy-first replacement for a pulled header-modding tool: set, append or remove request/response headers with minimal permissions.',
    details: ['Grouped configs, URL and initiator-domain filters, history suggestions, master switch.', 'Local-only storage; used by teammates daily.'],
  },
  {
    slug: 'school',
    name: 'Cadet academy website',
    kind: 'Client work · Next.js',
    year: '2026',
    stack: ['Next.js 15', 'Tailwind', 'HeroUI', 'Framer Motion', 'Supabase'],
    blurb: 'Full school site with admissions, academics, gallery, news, notice board, staff directory and an admin panel.',
    details: ['App Router with a Supabase-backed admin for staff to publish notices and news.'],
  },
  {
    slug: 'fatima',
    name: 'FATIMA',
    kind: 'iOS app · SwiftUI',
    year: '2026',
    stack: ['SwiftUI', 'AVFoundation'],
    blurb: 'An alphabet-learning app for kids: letters, illustrated stories, games, achievements, voice playback and progress tracking.',
    details: ['Tested on device on iPhone 16.'],
  },
  {
    slug: 'attendance',
    name: 'Student Attendance System',
    kind: 'Full stack · live',
    year: '2025',
    stack: ['React', 'Ant Design', 'Express 5', 'Prisma', 'PostgreSQL', 'Docker'],
    blurb: 'Attendance management with a React/Ant Design frontend and an Express 5 + Prisma API, deployed with Docker and CI pipelines.',
    details: ['Frontend and backend both deployed on Vercel.'],
    links: [{ label: 'Live', href: 'https://attendance-project-omega.vercel.app' }],
  },
  {
    slug: 'go-api',
    name: 'Go Task Manager API',
    kind: 'Backend · Go',
    year: '2026',
    stack: ['Go 1.22', 'pgx', 'PostgreSQL', 'goose', 'Docker', 'GitHub Actions'],
    blurb: 'A production-style REST API: net/http, structured slog logging, migrations, httptest coverage, golangci-lint and CI.',
    details: ['Built to go deep on Go idioms and production hygiene.'],
    links: [{ label: 'Code', href: 'https://github.com/devrashed01/go-project' }],
  },
  {
    slug: 'proximity',
    name: 'Proximity auto-lock',
    kind: 'Swift package',
    year: '2026',
    stack: ['Swift', 'CoreBluetooth'],
    blurb: 'Locks the Mac when your paired iPhone walks away, using BLE signal strength.',
    details: ['Small, sharp utility — part of a habit of building the tools I wish existed.'],
  },
  {
    slug: 'ios-refresh',
    name: 'ios-refresh',
    kind: 'macOS automation',
    year: '2026',
    stack: ['Shell', 'launchd', 'xcodebuild', 'devicectl'],
    blurb: 'Free Apple ID apps stop opening after 7 days. This launch agent checks hourly and rebuilds and reinstalls my iPhone apps before they expire, keeping their data.',
    details: ['Notifies on renewals, failed builds, or when the phone is out of reach close to expiry.'],
  },
  {
    slug: 'rokstar',
    name: 'Rokstar',
    kind: 'ThemeForest template',
    year: '2018',
    stack: ['HTML5', 'CSS3', 'jQuery'],
    blurb: 'A one-page portfolio template sold on ThemeForest under my author name codexfusion. 325+ sales, 5.0 buyer rating.',
    details: ['Shipped with full documentation and buyer support.'],
    links: [{ label: 'ThemeForest', href: 'https://themeforest.net/item/rokstar-onepage-portfolio-html5-template/21522392' }],
  },
]

export const achievements = [
  { k: '325+', title: 'sales, 5.0 rating', body: 'Rokstar sold on ThemeForest in my first year as an author — real buyers, real support tickets.' },
  { k: '4', title: 'native macOS apps shipped solo', body: 'WorkPilot, AgentBoy, wk and InputLock: landing sites, release pipelines and installers, in daily use. Plus RentPin on iPhone and Android, and two browser games.' },
  { k: 'Lead', title: 'ran a frontend team', body: 'Led and mentored developers at ItechSoft; today I review PRs and onboard engineers at Strativ.' },
  { k: 'AI', title: 'rolled out AI-assisted dev', body: 'Agent rules, a codebase knowledge graph, AI pre-commit review and auto standups — across a whole team.' },
]

// Recruiter fit check: each requirement maps to concrete evidence on this site.
export const requirements: { key: string; label: string; evidence: string[] }[] = [
  { key: 'react', label: 'React / TypeScript', evidence: ['9+ years of React; TypeScript in every production codebase since 2020.', '830+ commits on a multi-tenant React 19 booking SaaS.'] },
  { key: 'next', label: 'Next.js', evidence: ['Shipped App Router + Server Components apps at NexusLab.', 'Built a Next.js 15 + Supabase school platform.'] },
  { key: 'lead', label: 'Tech lead / mentoring', evidence: ['Led a frontend team at ItechSoft (2018–2021).', 'Owns architecture decisions, PR reviews and onboarding at Strativ.'] },
  { key: 'perf', label: 'Performance & a11y', evidence: ['Improved Core Web Vitals and fixed WCAG issues on customer-facing pages.', 'This site: instanced WebGL, reduced-motion fallbacks, keyboard-first.'] },
  { key: 'remote', label: 'Remote / async', evidence: ['Works async daily with a team in Sweden.', 'Freelanced for international clients on Upwork and PeoplePerHour.'] },
  { key: 'product', label: 'Product ownership', evidence: ['Designed, built, released and supports WorkPilot, AgentBoy, wk and RentPin end to end.', 'Ran a ThemeForest product with 325+ customers.'] },
  { key: 'ai', label: 'AI / LLM tooling', evidence: ['Claude-powered features in WorkPilot; AgentBoy and wk are built around Claude Code sessions.', 'Rolled out AI-assisted workflows across a team.'] },
  { key: 'fullstack', label: 'Full-stack range', evidence: ['Node/Express + Prisma, Django REST, Go + Postgres APIs.', 'Swift/SwiftUI and Kotlin native apps, Go CLIs and Python computer vision.'] },
  { key: 'testing', label: 'Testing culture', evidence: ['Jest, Vitest, Testing Library, Playwright, Cypress, Storybook.', '22-test pytest suite on the CV thesis; 60fps UI film tests in AgentBoy.'] },
]
