import Panel from './Panel'
import { services } from '../content'

export default function Services() {
  return (
    <Panel id="services" cmd="cat" file="services.md">
      <ul className="services">
        {services.map((s) => <li key={s}>{s}</li>)}
      </ul>
    </Panel>
  )
}
