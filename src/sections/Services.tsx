import { services } from '../content'

export default function Services() {
  return (
    <section id="services" className="section">
      <h2>services.md</h2>
      <ul className="services">
        {services.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </section>
  )
}
