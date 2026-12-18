import { profile, projects, publishable } from '../content'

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
        <p className="prompt">
          <span aria-hidden="true">$ whoami → </span>
          {profile.who}
        </p>
        <h1 className="cursor">{profile.tagline}</h1>
        <p className="intro">{profile.intro}</p>
        <div className="actions">
          <a className="btn primary" href={`mailto:${profile.email}`}>./email-me</a>
          <a className="btn" href={profile.github}>github</a>
        </div>
      </div>
      <nav className="window" aria-label="Site contents">
        <div className="bar" aria-hidden="true">$ tree ~/felix</div>
        <div className="tree">
          <div className="root" aria-hidden="true">~/felix</div>
          {tree.map(([prefix, href, label]) => (
            <div key={href}>
              <span className="dim" aria-hidden="true">{prefix}</span>
              <a href={href}>{label}</a>
            </div>
          ))}
        </div>
      </nav>
    </header>
  )
}
