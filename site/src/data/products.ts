export type Product = {
  id: string
  name: string
  kind: string
  /** Short uppercase eyebrow above the title. */
  eyebrow: string
  /** One-sentence promise, displayed large under the title. */
  promise: string
  /** Two or three plain sentences about what the product is. */
  intro: string
  /** Optional original-language tagline shown as a quote. */
  quote?: { text: string; source: string }
  features: Array<{ title: string; text: string }>
  stack: string[]
  image: string
  imageAlt: string
  /** Backdrop behind the hero screenshot. */
  imageBg: string
  accent: string
  accentStrong: string
  surface: string
  links: Array<{ label: string; href: string; primary?: boolean }>
  proofs: string[]
  /** Replaces the default "Need an app like this?" closing block. */
  cta?: { title: string; text: string }
}

export const products: Record<string, Product> = {
  nourdaily: {
    id: 'nourdaily',
    name: 'Nourdaily',
    kind: 'Personal product · Flutter · Web',
    eyebrow: 'Personal product · Flutter',
    promise: 'A calm daily feed for Muslim readers: curated articles, video and audio, with discussions and a reading journey that follows you.',
    intro:
      'Nourdaily is a Flutter content platform in the spirit of daily.dev, made for the Muslim community. It brings curated articles, video and audio into one feed, then adds the social layer: upvotes, discussions, reading history and a personal reading journey.',
    features: [
      {
        title: 'Curated discovery feed',
        text: 'Popular, most upvoted and recommended feeds surface the best new writing, so readers open one place instead of scrolling five.',
      },
      {
        title: 'Read, watch, listen',
        text: 'Articles, video and audio share the same card and open in place. The reader never has to leave the feed to finish something worth their time.',
      },
      {
        title: 'Community signals',
        text: 'Upvotes, comments, saves, reading history and submission tools keep quality high and give contributors a reason to come back.',
      },
    ],
    stack: ['Flutter', 'Dart', 'Flutter Web', 'Content platform'],
    image: '/images/nourdaily/app.jpg',
    imageAlt: 'Nourdaily feed with curated articles, upvotes, comments and saved posts',
    imageBg: '#141416',
    accent: '#1FA85C',
    accentStrong: '#0F7A43',
    surface: '#EAF7EF',
    links: [
      { label: 'Open nourdaily.com', href: 'https://nourdaily.com', primary: true },
      { label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=pNEG1AQ4XPc' },
    ],
    proofs: ['Live at nourdaily.com', 'Flutter web and mobile', 'Personal product'],
  },

  pukatflow: {
    id: 'pukatflow',
    name: 'PukatFlow',
    kind: 'Personal product · Android pilot · Flutter',
    eyebrow: 'Personal product · Android pilot',
    promise: 'Trip money recorded, profit or loss made readable. A boat cash book for Toke Boat operators that lives on one Android phone.',
    intro:
      'PukatFlow is an Android pilot ledger built for Toke Boat operators in Aceh. It tracks trips and vessels, keeps the cash book, turns plain-language notes into structured entries, and prepares profit-sharing notes ready to send on WhatsApp. It is made for life on the water: solar, ice, rations and catch, without waiting for a good signal.',
    quote: {
      text: 'Modal trip tercatat. Laba atau tekor, terbaca.',
      source: 'PukatFlow tagline (Indonesian): trip capital recorded, profit or loss made readable.',
    },
    features: [
      {
        title: 'Trip and vessel ledger',
        text: 'Start a trip, record solar, ice, rations and crew costs, then enter catch and sales as they come in. Each trip keeps its own record.',
      },
      {
        title: 'AI-assisted entries',
        text: 'Type a sentence such as "solar 3.5jt untuk trip hari ini" and the assistant turns it into a structured cash-book entry you can review and edit.',
      },
      {
        title: 'Profit sharing, ready to send',
        text: 'See whether the trip made a profit or a loss, with profit-sharing notes formatted to share on WhatsApp in one tap.',
      },
    ],
    stack: ['Flutter', 'Android', 'AI assistant', 'Offline-first'],
    image: '/images/pukatflow/hero.jpg',
    imageAlt: 'PukatFlow landing page showing the AI assistant that records a solar fuel entry from a typed sentence',
    imageBg: '#0E1317',
    accent: '#F05B53',
    accentStrong: '#B93B33',
    surface: '#FFF0EE',
    links: [
      { label: 'Open pukatflow.netlify.app', href: 'https://pukatflow.netlify.app', primary: true },
    ],
    proofs: ['Android pilot in Aceh', 'Offline on the boat', 'Built with Flutter'],
  },

  hiquran: {
    id: 'hiquran',
    name: 'hiQuran',
    kind: 'Personal product · Flutter · Open source',
    eyebrow: 'Personal product · Flutter · Open source',
    promise: 'A digital Quran with prayer times and tafsir in a calm reading interface.',
    intro:
      'hiQuran is a Flutter app for reading the Quran, keeping prayer times and reading tafsir without distraction. The interface stays quiet on purpose: clear Arabic typography, soft surfaces and one accent per screen. The source is open on GitHub with 65+ stars.',
    features: [
      {
        title: 'Quran reader',
        text: 'Surahs with Arabic text, transliteration and translation, and a focused reading view that keeps your place.',
      },
      {
        title: 'Prayer times',
        text: 'A time and location aware schedule for the five daily prayers, with a countdown to the next one.',
      },
      {
        title: 'Tafsir alongside',
        text: 'Read commentary beside the verses without losing your place in the surah.',
      },
    ],
    stack: ['Flutter', 'GetX', 'Supabase', 'Firebase'],
    image: '/images/hiquran.jpg',
    imageAlt: 'hiQuran app screens: surah list, Quran reader and prayer times',
    imageBg: '#EEF7F2',
    accent: '#1F8A6B',
    accentStrong: '#12654C',
    surface: '#EEF7F2',
    links: [
      { label: 'View source on GitHub', href: 'https://github.com/sahibul-nf/hiQuran', primary: true },
      { label: 'Watch the app demo', href: 'https://www.loom.com/share/ee69bb2e827745489359750cc84d926d' },
    ],
    proofs: ['65+ GitHub stars', 'Flutter · iOS and Android', 'Open source'],
  },

  'otonom-agents-media': {
    id: 'otonom-agents-media',
    name: 'Otonom Agents Media',
    kind: 'Personal project · Python · Next.js · AI agents',
    eyebrow: 'Personal project · AI agents',
    promise: 'A content studio I built to turn long videos into short clips, with AI agents that can help run it.',
    intro:
      'I run my own content channels and was using Opus Clip and NotebookLM to produce for them. I wanted less manual work and no clipping subscription, so I built my own pipeline. A Python engine does the production work, a Next.js dashboard is where clips get reviewed, and it later grew into the agent-run content studio I use today.',
    features: [
      {
        title: 'Long video to short clips',
        text: 'Paste a YouTube link, pick from the suggested clip candidates, then fix captions and re-render in the editor.',
      },
      {
        title: 'AI agents as operators',
        text: 'An MCP server lets agents create content packages, propose topics, ingest long videos and read the review queue.',
      },
      {
        title: 'You set the autonomy',
        text: 'Off waits for approval. Assisted (the default) schedules clips that pass quality checks after 12 hours. Full schedules them right away.',
      },
    ],
    stack: ['Python', 'Next.js', 'React', 'MCP', 'ffmpeg'],
    image: '/images/otonom/editor.jpg',
    imageAlt: 'Clip editor with the transcript, a vertical video preview with captions and a timeline',
    imageBg: '#161618',
    accent: '#22b8c4',
    accentStrong: '#0b737c',
    surface: '#e6f7f9',
    links: [{ label: 'View source on GitHub', href: 'https://github.com/sahibul-nf/otonom-agents-media', primary: true }],
    proofs: ['Open source (MIT)', 'Runs on your own machine', 'Not a hosted product'],
    cta: {
      title: 'Want agents in your workflow?',
      text: 'I build apps and the tooling around them, written-first and async, with clear updates in writing. Usually reply within 24 hours.',
    },
  },
}

export const productOrder = ['nourdaily', 'pukatflow', 'hiquran', 'otonom-agents-media'] as const
