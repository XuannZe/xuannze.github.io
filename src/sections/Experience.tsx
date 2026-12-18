import { experience } from '../content'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2>experience.md</h2>
      {experience.map((e) => (
        <div key={e.role} className="entry">
          <h3>{e.role}</h3>
          <p className="dim">{e.place}</p>
          <p>{e.detail}</p>
        </div>
      ))}
    </section>
  )
}
