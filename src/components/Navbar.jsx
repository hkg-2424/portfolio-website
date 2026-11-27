import { useEffect, useRef, useState } from 'react'
import { navLinks, profile } from '../data/profile.js'
import Icon from './Icons.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [progress, setProgress] = useState(0)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)

      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)

      let current = ''
      for (const link of navLinks) {
        const sec = document.querySelector(link.href)
        if (sec && window.scrollY >= sec.offsetTop - 150) current = link.href
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  const initials = profile.name.split(' ').map((w) => w[0]).join('').slice(0, 2)

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <nav className="nav-inner" ref={navRef}>
          <a href="#home" className="brand" onClick={() => setOpen(false)}>
            <span className="brand-mark">{initials}</span>
            <span className="brand-name">{profile.name.split(' ')[0]}</span>
            <span className="brand-role">M.Tech CSE · IIT (ISM)</span>
          </a>

          <div className="nav-right">
            <ul className={`nav-links ${open ? 'open' : ''}`}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={active === link.href ? 'active' : ''}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mobile-resume-li">
                <a
                  href={profile.resumeFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-nav-cta"
                  download="Harshkumar_Gupta_Resume.pdf"
                  onClick={() => setOpen(false)}
                >
                  <Icon name="download" size={15} /> Download Résumé
                </a>
              </li>
            </ul>

            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta"
              download="Harshkumar_Gupta_Resume.pdf"
            >
              <Icon name="download" size={15} /> Résumé
            </a>

            <button
              className={`hamburger ${open ? 'open' : ''}`}
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <span /><span /><span />
            </button>
          </div>
        </nav>
      </header>
    </>
  )
}
