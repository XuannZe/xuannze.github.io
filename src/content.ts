import flexChart from './assets/flex-chart.webp'
import flexTrade from './assets/flex-trade.webp'

export const profile = {
  name: 'Felix',
  email: 'felixderoll@gmail.com',
  github: 'https://github.com/XuannZe',
  tagline: 'I build web, desktop and game software',
  who: 'felix / cyber security @ BINUS / lab assistant @ SLC',
  // Shown in Contact. Entries containing TODO are hidden on the live site.
  freelance: [{ label: 'TODO: Fiverr / Upwork / Contra profile', url: '#' }],
  intro:
    'Clean architecture, readable code and security in mind. I can take your idea from a sketch to working software, and I keep you updated along the way.',
}

/** Drops anything still marked TODO when building the live site. */
export function publishable<T>(items: T[], prod: boolean = import.meta.env.PROD): T[] {
  return prod ? items.filter((item) => !JSON.stringify(item).includes('TODO')) : items
}

export type ProjectImage = { src: string; alt: string; width: number; height: number }

export type Project = {
  id: string
  title: string
  summary: string
  highlights: string[]
  stack: string[]
  images: ProjectImage[]
}

export const projects: Project[] = [
  {
    id: 'tauri-desktop-app',
    title: 'FleX',
    summary:
      'A stock trading platform made of three desktop apps (investor, admin and analyst) that share one Rust API server.',
    highlights: [
      'Trading with a live order book, limit and market orders, and a PIN check before every order.',
      'Stock charts with MA, EMA and RSI indicators, plus lines and rectangles you can draw, move and save.',
      'Account verification that moves between apps: the investor submits, the compliance team reviews, the investor is notified.',
      'Desktop apps follow MVC; the server follows hexagonal architecture, so business rules stay independent of the database and outside services.',
    ],
    stack: ['Tauri', 'Rust', 'Axum', 'React', 'TypeScript', 'MySQL (SeaORM)', 'Redis', 'NATS JetStream', 'Docker'],
    images: [
      { src: flexTrade, alt: 'FleX trade screen with a price chart, the order book and a buy order form', width: 1200, height: 1282 },
      { src: flexChart, alt: 'FleX stock chart with MA, EMA and RSI lines and a price alert', width: 1200, height: 1103 },
    ],
  },
  {
    id: 'unity-game',
    title: 'TODO: game name',
    summary: 'TODO: one sentence on what the game is and what the player does.',
    highlights: ['TODO: the mechanic or system you are proudest of.'],
    stack: ['Unity', 'C#'],
    images: [],
  },
]

export const experience = [
  {
    role: 'Laboratory Assistant',
    place: 'Software Laboratory Center, BINUS University (Kemanggisan)',
    detail: 'Teach programming classes and help students debug their code.',
  },
  {
    role: 'Cyber Security student, 3rd semester',
    place: 'BINUS University',
    detail: 'Studying secure software, networks and systems.',
  },
]

export const services = [
  'Web apps and landing pages',
  'Desktop apps (Tauri, Rust)',
  'Unity games and prototypes',
]
