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

export default function Hero() {
  return (
    <header className="hero">
      <div>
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
