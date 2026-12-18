import type { CSSProperties } from 'react'
import { profile, projects, publishable } from '../content'

// Order in the page-load "printing" sequence (see .print in styles.css).
const step = (i: number) => ({ '--i': i }) as CSSProperties

const shown = publishable(projects)
const tree: [prefix: string, href: string, label: string][] = [
  ['├── ', '#projects', 'projects/'],
  ...shown.map((p, i): [string, string, string] => [i === shown.length - 1 ? '│   └── ' : '│   ├── ', `#${p.id}`, p.id]),
  ['├── ', '#experience', 'experience.md'],
  ['├── ', '#services', 'services.md'],
  ['└── ', '#contact', 'contact.md'],
]

// "FELIX" in figlet's ANSI Shadow font; only the solid blocks are drawn, as crisp SVG rects
const banner = [
  '███████╗███████╗██╗     ██╗██╗  ██╗',
  '██╔════╝██╔════╝██║     ██║╚██╗██╔╝',
  '█████╗  █████╗  ██║     ██║ ╚███╔╝ ',
  '██╔══╝  ██╔══╝  ██║     ██║ ██╔██╗ ',
  '██║     ███████╗███████╗██║██╔╝ ██╗',
  '╚═╝     ╚══════╝╚══════╝╚═╝╚═╝  ╚═╝',
]
const CELL_W = 0.6 // a terminal cell is 0.6 wide by 1 tall
const runs = banner.flatMap((line, y) =>
  [...line.matchAll(/█+/g)].map((m) => ({ x: m.index * CELL_W, y, w: m[0].length * CELL_W })),
)
const bannerWidth = banner[0].length * CELL_W

export default function Hero() {
  return (
    <header className="hero">
      <div>
        <svg className="banner print" style={step(0)} aria-hidden="true" viewBox={`0 0 ${bannerWidth + 0.4} ${banner.length + 0.5}`} shapeRendering="crispEdges">
          <g className="shadow" transform="translate(0.4 0.5)">
            {runs.map((r) => <rect key={`${r.x},${r.y}`} x={r.x} y={r.y} width={r.w} height={1} />)}
          </g>
          {runs.map((r) => <rect key={`${r.x},${r.y}`} x={r.x} y={r.y} width={r.w} height={1} />)}
        </svg>
        <p className="prompt print" style={step(0)}>
          <span aria-hidden="true">$ whoami → </span>
          {profile.who}
        </p>
        <h1 className="cursor print" style={step(1)}>{profile.tagline}</h1>
        <p className="intro print" style={step(2)}>{profile.intro}</p>
        <div className="actions print" style={step(3)}>
          <a className="btn primary" href={`mailto:${profile.email}`}>./email-me</a>
          <a className="btn" href={profile.github}>github</a>
        </div>
      </div>
      <nav className="window print" style={step(2)} aria-label="Site contents">
        <div className="bar" aria-hidden="true">$ tree ~/felix</div>
        <div className="tree">
          <div className="root print" style={step(4)} aria-hidden="true">~/felix</div>
          {tree.map(([prefix, href, label], i) => (
            <div key={href} className="print" style={step(5 + i)}>
              <span className="dim" aria-hidden="true">{prefix}</span>
              <a href={href}>{label}</a>
            </div>
          ))}
        </div>
      </nav>
    </header>
  )
}
