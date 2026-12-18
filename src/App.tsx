import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Services from './sections/Services'
import StatusBar from './StatusBar'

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
      <footer className="footer">
        <p>$ exit</p>
        <p className="dim">logout. Built with React and Vite, © 2026 Felix.</p>
      </footer>
      <StatusBar />
    </div>
  )
}
