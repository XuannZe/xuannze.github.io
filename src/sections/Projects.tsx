import Panel from './Panel'
import { projects, publishable } from '../content'

export default function Projects() {
  return (
    <Panel id="projects" cmd="ls" file="projects/">
      {publishable(projects).map((p) => (
        <article key={p.id} id={p.id} className="project">
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
          <ul className="highlights">
            {p.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
          <ul className="stack" aria-label="Built with">
            {p.stack.map((s) => <li key={s}>{s}</li>)}
          </ul>
          {p.images.length > 0 && (
            <div className="shots">
              {p.images.map((img) => (
                <img key={img.src} src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" />
              ))}
            </div>
          )}
        </article>
      ))}
    </Panel>
  )
}
