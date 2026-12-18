import Panel from './Panel'
import { profile, publishable } from '../content'

export default function Contact() {
  return (
    <Panel id="contact" cmd="cat" file="contact.md">
      <p>Tell me what you want to build and when you need it.</p>
      <p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <br />
        <a href={profile.github}>github.com/XuannZe</a>
        {publishable(profile.freelance).map((f) => (
          <span key={f.label}>
            <br />
            <a href={f.url}>{f.label}</a>
          </span>
        ))}
      </p>
    </Panel>
  )
}
