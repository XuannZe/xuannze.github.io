import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Services from './sections/Services'

export default function App() {
  return (
    <div className="page">
      <Hero />
      <main>
        <Projects />
        <Experience />
        <Services />
        <Contact />
      </main>
    </div>
  )
}
