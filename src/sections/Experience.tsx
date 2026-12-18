import Panel from './Panel'
import { experience } from '../content'

export default function Experience() {
  return (
    <Panel id="experience" cmd="cat" file="experience.md">
      {experience.map((e) => (
        <div key={e.role} className="entry">
          <h3>{e.role}</h3>
          <p className="dim">{e.place}</p>
          <p>{e.detail}</p>
        </div>
      ))}
    </Panel>
  )
}
