export const profile = {
  name: 'Sahibul Nuzul Firdaus',
  brand: 'Sahibul NF',
  role: 'Mobile App Developer · Flutter · iOS & Android',
  location: 'Aceh, Indonesia',
  email: 'sahibulnuzulfirdaus13@gmail.com',
  headline:
    'Flutter mobile apps for iOS and Android — built new, finished when stalled, and shipped to the App Store and Play Store.',
  summary:
    'I work written-first and async, no calls needed: clear updates in writing so you can review on your own time. Recently shipped Musopen Practice (10K+ downloads, App Store & Play Store), Cardx (Go API, Firebase to Supabase migration for 200 existing users), BonkBytes, and the GGG Delivery app for GoGetGig. Supabase, Firebase, and Go when the app needs a backend.',
  availability: 'Available for new freelance & remote work',
  responseTime: 'Usually reply within 24 hours',
  links: {
    github: 'https://github.com/sahibul-nf',
    linkedin: 'https://www.linkedin.com/in/sahibul-nf',
    upwork: 'https://www.upwork.com/freelancers/sahibuln',
    contra: 'https://contra.com/sahibulnf',
    email: 'mailto:sahibulnuzulfirdaus13@gmail.com',
    portfolio: 'https://sahibul.dev',
  },
} as const

const cardxScreens = [
  {
    provider: 'image' as const,
    id: 'home-web',
    title: 'Home — web',
    src: '/images/cardx/home-web.jpg',
  },
  {
    provider: 'image' as const,
    id: 'home-ios',
    title: 'Home — iOS',
    src: '/images/cardx/home-ios.jpg',
  },
  {
    provider: 'image' as const,
    id: 'search',
    title: 'Marketplace search',
    src: '/images/cardx/search.png',
  },
  {
    provider: 'image' as const,
    id: 'card-detail',
    title: 'Card detail',
    src: '/images/cardx/card-detail.jpg',
  },
  {
    provider: 'image' as const,
    id: 'sales-history',
    title: 'Sales history',
    src: '/images/cardx/sales-history.png',
  },
]

const musopenDemos = [
  {
    provider: 'image' as const,
    id: 'screen-home',
    title: 'Home and practice streak',
    src: '/images/screens/musopen-home.webp',
  },
  {
    provider: 'image' as const,
    id: 'screen-timer',
    title: 'Timer and metronome',
    src: '/images/screens/musopen-timer.webp',
  },
  {
    provider: 'image' as const,
    id: 'screen-library',
    title: 'Music library',
    src: '/images/screens/musopen-library.webp',
  },
  {
    provider: 'image' as const,
    id: 'screen-piece',
    title: 'Piece details',
    src: '/images/screens/musopen-piece.webp',
  },
  {
    provider: 'image' as const,
    id: 'screen-goals',
    title: 'Goals',
    src: '/images/screens/musopen-goals.webp',
  },
  {
    provider: 'image' as const,
    id: 'screen-history',
    title: 'Practice history',
    src: '/images/screens/musopen-history.webp',
  },
  {
    provider: 'loom' as const,
    id: '3050251bf6ee4cf98be65c04597c243a',
    title: 'Home widget & practice time',
  },
  {
    provider: 'loom' as const,
    id: 'f07c8006e6a44798a87215b638dc8d9e',
    title: 'Android & iOS widgets',
  },
]

export const projects = [
  {
    id: 'musopen',
    title: 'Musopen Practice',
    year: '2024–25 · Client · Musopen',
    blurb:
      'Practice companion for classical musicians — session timers, streaks, and home-screen progress. Built iOS WidgetKit, Android Glance, Dynamic Island Live Activities, and the practice engine; 10K+ downloads on the Play Store and App Store.',
    tags: ['Flutter', 'WidgetKit', 'Glance', 'Live Activities'],
    image: '/images/musopen/play-store-screens.png',
    href: '#case-musopen',
    live: 'https://play.google.com/store/apps/details?id=com.musopen.practice',
    demos: musopenDemos,
    featured: true,
    caseStudyId: 'musopen',
    walkthroughOnRequest: false,
    stars: null,
  },
  {
    id: 'canvas',
    title: 'Node-based Workflow Canvas',
    year: '2024–26 · Client · BonkBytes',
    blurb:
      'Visual workflow studio in the browser for technical teams — design DAG pipelines, run HTTP and JS steps in a Deno sandbox, and collaborate live. Flutter Web, Supabase Realtime, AWS.',
    tags: ['Flutter', 'GetX', 'Deno', 'Supabase', 'AWS'],
    image: '/images/canvas-workflow.jpg',
    href: '#case-bonkbytes-canvas',
    live: null,
    demos: [
      { provider: 'loom', id: '54d47d1db328497a80e4727cff8859cc', title: 'Workflow nodes' },
      { provider: 'loom', id: '90d769c957104766bc54d724bd96ba99', title: 'Subflow node' },
    ],
    featured: true,
    caseStudyId: 'bonkbytes-canvas',
    walkthroughOnRequest: false,
    stars: null,
  },
  {
    id: 'cardx',
    title: 'Cardx',
    year: '2022–24 · Client · S2bc Studios',
    blurb:
      'Collectors catalog cards, track value over time, and browse eBay listings — Flutter iOS/web with Golang APIs, Redis caching, and sales-history crawlers at appcardx.com.',
    tags: ['Flutter', 'Golang', 'Supabase', 'Redis', 'eBay'],
    image: '/images/cardx/home-web.jpg',
    href: '#case-cardx',
    live: 'https://appcardx.com',
    demos: cardxScreens,
    featured: true,
    caseStudyId: 'cardx',
    walkthroughOnRequest: false,
    stars: null,
  },
  {
    id: 'hiquran',
    title: 'hiQuran',
    year: '2023 · Personal',
    blurb:
      'A digital Quran experience with prayer times, tafsir, and a calm reading UI — built with Flutter, GetX, Supabase, and Firebase.',
    tags: ['Flutter', 'GetX', 'Supabase', 'Firebase'],
    image: '/images/hiquran.jpg',
    href: '/hiquran/',
    live: null,
    demos: [{ provider: 'loom', id: 'ee69bb2e827745489359750cc84d926d', title: 'App demo' }],
    featured: false,
    caseStudyId: null,
    walkthroughOnRequest: false,
    stars: 65,
  },
  {
    id: 'nourdaily',
    title: 'Nourdaily',
    year: '2024 · Personal',
    blurb:
      'Flutter content platform for the Muslim community (daily.dev-style discovery): curated articles, video, and audio, plus discussions, upvotes, and personalized reading journeys.',
    tags: ['Flutter', 'Muslim Community', 'Content Platform'],
    image: '/images/nourdaily/app.jpg',
    href: '/nourdaily/',
    live: 'https://nourdaily.com',
    demos: [{ provider: 'youtube', id: 'pNEG1AQ4XPc', title: 'App demo' }],
    featured: false,
    caseStudyId: null,
    walkthroughOnRequest: false,
    stars: null,
  },
  {
    id: 'quot',
    title: 'Quot',
    year: 'Personal',
    blurb:
      'Flutter quotes app with a Supabase backend — browse, save, and share quotes.',
    tags: ['Flutter', 'Supabase'],
    image: '/images/quot.jpg',
    href: 'https://github.com/sahibul-nf/quotes_app',
    live: 'https://quot.codemagic.app/',
    demos: [{ provider: 'loom', id: 'ee61baa6312b4aec9d7b0fa552ab7015', title: 'App preview' }],
    featured: false,
    caseStudyId: null,
    walkthroughOnRequest: false,
    stars: 15,
  },
  {
    id: 'pukatflow',
    title: 'PukatFlow',
    year: '2025– · Personal · Pilot',
    blurb:
      'Android pilot ledger for Toke Boat operators: trip + vessel tracking, cash book, AI-assisted entries, and profit-sharing notes ready for WhatsApp.',
    tags: ['Android', 'AI Assistant', 'Ledger', 'Personal'],
    image: '/images/pukatflow/hero.jpg',
    href: '/pukatflow/',
    live: 'https://pukatflow.netlify.app',
    demos: [],
    featured: false,
    caseStudyId: null,
    walkthroughOnRequest: false,
    stars: null,
  },
  {
    id: 'otonom-agents-media',
    title: 'Otonom Agents Media',
    year: 'Personal',
    blurb:
      'Built to replace paid clipping tools for my own channels: a Python media engine and Next.js dashboard that turn long videos into short clips, with a review queue and MCP tools for AI agents.',
    tags: ['Python', 'Next.js', 'MCP', 'AI Agents', 'Personal'],
    image: '/videos/otonom-agents-media.jpg',
    href: '/otonom-agents-media/',
    // Set to the Netlify demo URL once it is deployed.
    live: null,
    demos: [],
    featured: false,
    caseStudyId: null,
    walkthroughOnRequest: false,
    stars: null,
  },
  {
    id: 'solo-dev-ai-kit',
    title: 'solo-dev-ai-kit',
    year: '2025– · Personal',
    blurb:
      'Portable bootstrap for solo-dev + AI workflows: issue triage, multi-agent rules, and a repeatable path from approval to QA close.',
    tags: ['AI Workflow', 'Cursor', 'Developer Tools'],
    image: '/images/solo-dev-ai.svg',
    href: 'https://github.com/sahibul-nf/solo-dev-ai-kit',
    live: null,
    demos: [],
    featured: false,
    caseStudyId: null,
    walkthroughOnRequest: false,
    stars: null,
  },
] as const

/** Public App Store screens of the GoGetGig courier app. */
export const gggDelivery = {
  id: 'ggg-delivery',
  title: 'GGG Delivery',
  demos: (
    [
      ['available', 'Available gigs'],
      ['summary', 'Gig summary'],
      ['mine', 'My gigs'],
      ['gig', 'Stops'],
      ['proof', 'Proof of delivery'],
    ] as const
  ).map(([name, title]) => ({
    provider: 'image' as const,
    id: `ggg-${name}`,
    title,
    src: `/images/screens/ggg-${name}.webp`,
  })),
}

export const experience = [
  {
    company: 'BonkBytes',
    role: 'Full-Stack Flutter Developer',
    period: '2024 — Present',
    points: [
      'Architected a Flutter Web visual workflow studio (102K+ LOC): 18-policy canvas, 20+ node types, subflows, local + cloud DAG execution, and live multi-user presence.',
      'Built 5 Deno edge functions with an isolated JS sandbox, SSRF guards, round-trip YAML workflow blueprints and DBML ERD sync, 38 PostgreSQL migrations (RLS, Vault), and 545 tests with AWS S3/CloudFront CI/CD.',
    ],
  },
  {
    company: 'Musopen',
    role: 'Flutter Developer',
    period: 'May 2024 — Jul 2025',
    points: [
      'Shipped iOS WidgetKit and Android Glance home widgets (daily time + 7-day goal rings) and iOS Dynamic Island / Live Activities with lock-screen timer drift correction.',
      'Built the practice session engine: count-up/count-down timer, metronome, waveform recording, and S3 attachments — plus HTTP/2 networking (Cronet / Cupertino) and Page Object Model integration tests.',
    ],
  },
  {
    company: 'S2bc Studios',
    role: 'Software Developer',
    period: 'Nov 2022 — Dec 2024',
    points: [
      'Built Cardx (appcardx.com): Flutter iOS/web clients and Golang REST APIs for collections, wishlist, comments, and category bookmarks.',
      'Integrated eBay Browse, Redis caching, PostgreSQL, Supabase, and crawlers for sales history and top-selling cards.',
    ],
  },
  {
    company: 'GoGetGig (DrugLift)',
    role: 'Flutter Developer',
    period: 'Jun 2023 — Jun 2024',
    points: [
      'Redesigned the existing Flutter delivery-driver MVP (now GGG Delivery by GoGetGig on the Play Store and US App Store): 4-tab shell, design system, shimmer loaders, and more reliable QR scanning.',
      'Added features and tuned performance; built a Hive offline sync queue so signatures, photos, and failed-delivery reports persist and retry on reconnect, plus English/Indonesian localization (260+ strings).',
    ],
  },
  {
    company: 'Kopwar',
    role: 'Software Developer',
    period: 'Jul 2022 — Oct 2022',
    points: [
      'Built e-commerce mobile flows with realtime in-app messaging using Socket.io and Flutter.',
      'Collaborated with design and backend teammates on API integrations and responsive UI.',
    ],
  },
  {
    company: 'LingoTalk',
    role: 'Mobile Developer',
    period: 'Aug 2021 — Dec 2021',
    points: [
      'Contributed to an established Flutter language-learning product.',
      'Worked with mobile, backend, and design teams on shipped releases.',
    ],
  },
] as const

export const skills = [
  {
    group: 'Mobile',
    items: ['Flutter', 'Dart', 'Riverpod', 'GetX', 'Realtime UI', 'Flutter Web'],
  },
  {
    group: 'Backend',
    items: ['Golang', 'Gin', 'REST APIs', 'Socket.io', 'JWT', 'PostgreSQL', 'Redis'],
  },
  {
    group: 'Platform',
    items: ['Supabase', 'Firebase', 'AWS', 'Docker', 'Edge Functions', 'CI/CD'],
  },
  {
    group: 'Tools',
    items: ['Cursor', 'Claude', 'Codex'],
  },
  {
    group: 'Practice',
    items: ['System Design', 'Automated Testing', 'AI-assisted Delivery', 'TypeScript', 'Figma'],
  },
] as const

/** Quick-scan core stack shown in About (keep short). */
export const coreStack = [
  'Flutter',
  'Golang',
  'Supabase',
  'PostgreSQL',
  'Cursor',
  'Claude',
  'Codex',
] as const

export const caseStudies = [
  {
    id: 'bonkbytes-canvas',
    client: 'BonkBytes',
    title: 'Node-based workflow canvas',
    period: '2024 — Present',
    role: 'Full-Stack Flutter Developer',
    outcome: 'A production studio I built and owned end to end.',
    highlights: [
      { label: 'Canvas', text: '18-policy engine with 20+ node types, including subflows.' },
      { label: 'Execution', text: 'DAG workflows run locally or on Deno cloud, with an isolated JS sandbox.' },
      { label: 'Quality', text: '545 automated tests and 38 database migrations.' },
    ],
    stack: ['Flutter', 'GetX', 'Deno', 'Supabase', 'AWS'],
    liveUrl: null,
    demos: [
      { provider: 'loom', id: '54d47d1db328497a80e4727cff8859cc', title: 'Workflow nodes' },
      { provider: 'loom', id: '90d769c957104766bc54d724bd96ba99', title: 'Subflow node' },
    ],
    walkthroughOnRequest: false,
  },
  {
    id: 'musopen',
    client: 'Musopen',
    title: 'Musopen Practice companion app',
    period: 'May 2024 — Jul 2025',
    role: 'Flutter Developer',
    outcome: 'A practice timer that stays accurate when the phone is locked.',
    highlights: [
      { label: 'Lock screen', text: 'Dynamic Island and Live Activities.' },
      { label: 'Widgets', text: 'iOS and Android home-screen widgets with daily time and 7-day goal rings.' },
      { label: 'Practice tools', text: 'timers, metronome and waveform recording.' },
    ],
    stack: ['Flutter', 'GetX', 'WidgetKit', 'Glance', 'ActivityKit'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.musopen.practice',
    demos: musopenDemos,
    walkthroughOnRequest: false,
  },
  {
    id: 'ggg-delivery',
    client: 'GoGetGig',
    title: 'GGG Delivery',
    period: 'Jun 2023 — Jun 2024',
    role: 'Flutter Developer',
    outcome: 'Proof of delivery that survives a dropped connection.',
    highlights: [
      { label: 'Offline', text: 'signatures, photos and failed-delivery reports retry on reconnect.' },
      { label: 'Redesign', text: 'MVP rebuilt around a 4-tab shell and a design system.' },
      { label: 'Scanning', text: 'more reliable QR scanning.' },
    ],
    stack: ['Flutter', 'Hive', 'Localization'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.ggg.offer',
    demos: gggDelivery.demos,
    walkthroughOnRequest: false,
  },
  {
    id: 'cardx',
    client: 'S2bc Studios',
    title: 'Cardx collectibles platform',
    period: '2022 — 2024',
    role: 'Software Developer',
    outcome: 'Card collecting with market data built in.',
    highlights: [
      { label: 'Apps', text: 'Flutter for iOS and web, live at appcardx.com.' },
      { label: 'Backend', text: 'Go APIs for collections, comments, wishlist and search.' },
      { label: 'Market data', text: 'eBay listings, sales-history crawlers and hourly value tracking.' },
    ],
    stack: ['Flutter', 'Golang', 'Supabase', 'Redis', 'PostgreSQL', 'eBay'],
    liveUrl: 'https://appcardx.com',
    demos: cardxScreens,
    walkthroughOnRequest: false,
  },
] as const

/**
 * Real client feedback only.
 * Do not publish rates, earnings, or private contract terms.
 * Leo Gjoni left a 5.0 rating; no public written review text was available in the source screenshot.
 */
export const testimonials = [
  {
    id: 'aaron-dunn',
    quote: 'Great work.',
    rating: '5.0',
    role: 'Aaron Dunn',
    context: 'Musopen Practice · Upwork · widgets, Live Activities, practice engine · 2024–2025',
  },
  {
    id: 'leo-gjoni',
    quote: null,
    rating: '5.0',
    role: 'Leo Gjoni',
    context: 'DrugLift · Upwork · medical courier driver app redesign · 2023–2024',
  },
  {
    id: 'wilfried',
    quote: 'I am satisfied with this glossary.',
    rating: null,
    role: 'Wilfried',
    context: 'Client · Flashcard app · Germany',
  },
] as const

export const education = {
  school: 'Universitas Islam Negeri Ar-Raniry',
  degree: 'Bachelor of Technology — Information Technology',
  period: '2018 — 2023',
  grade: 'GPA 3.68',
} as const
