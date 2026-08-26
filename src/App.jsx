import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import CompetitiveProfiles from './components/CompetitiveProfiles.jsx'
import Contact from './components/Contact.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  useReveal()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <CompetitiveProfiles />
        <Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Harshkumar Gupta. Built with React.</p>
      </footer>
    </>
  )
}
