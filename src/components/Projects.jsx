import { projects } from '../data/profile.js'

export default function Projects() {
  return (
    <section id="projects" className="section reveal">
      <h2 className="section-title">Projects</h2>
      <div className="cards-grid">
        {projects.map((p) => (
          <article key={p.title} className="card project-card">
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul className="tech-tags">
              {p.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className="project-links">
              {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
              {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live Demo ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
