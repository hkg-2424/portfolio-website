import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Achievements from './components/Achievements.jsx'
import CompetitiveProfiles from './components/CompetitiveProfiles.jsx'
import Contact from './components/Contact.jsx'
import BackToTop from './components/BackToTop.jsx'
import ScrollBackdrop from './components/ScrollBackdrop.jsx'
import useReveal from './hooks/useReveal.js'
import useCodingStats from './hooks/useCodingStats.js'

export default function App() {
  useReveal()
  // One network call, shared by every section that shows CP numbers.
  const cpProfiles = useCodingStats()

  return (
    <>
      <ScrollBackdrop />
      <Navbar />
      <main>
        <Hero cpProfiles={cpProfiles} />
        <About cpProfiles={cpProfiles} />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <CompetitiveProfiles profiles={cpProfiles} />
        <Contact />
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Harshkumar Gupta</span>
        <span className="footer-built">
          Dual Degree CSE & Petroleum · IIT (ISM) Dhanbad
          <span className="footer-heart">♥</span>
        </span>
      </footer>

      <BackToTop />
    </>
  )
}
