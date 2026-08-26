import { profile, socials } from '../data/profile.js'

export default function Hero() {
  const githubSocial = socials.find((s) => s.platform === 'GitHub')

  return (
    <section id="home" className="hero">
      <div className="hero-content reveal">
        <p className="hero-hi">Hi there, I'm</p>
        <h1 className="hero-name">{profile.name}</h1>
        <h2 className="hero-tagline">{profile.tagline}</h2>
        <p className="hero-desc">{profile.heroDescription}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          {githubSocial && (
            <a href={githubSocial.url} target="_blank" rel="noreferrer" className="btn btn-outline" aria-label="GitHub Profile">
              GitHub ↗
            </a>
          )}
          <a
            href={profile.resumeFile}
            download="Harshkumar_Gupta_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            aria-label="Download resume PDF"
          >
            Download Resume ↓
          </a>
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down">⌄</a>
    </section>
  )
}
