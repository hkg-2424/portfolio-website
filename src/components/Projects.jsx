import { projects, sectionMeta } from '../data/profile.js'
import Icon from './Icons.jsx'

export default function Projects() {
  const meta = sectionMeta.projects

  return (
    <section id="projects" className="section reveal">
      <div className="section-head">
        <p className="section-kicker">{meta.kicker}</p>
        <h2 className="section-title">{meta.title}</h2>
      </div>

      <div className="projects-grid stagger">
        {projects.map((p, i) => (
          <article key={p.title} className="card project-card">
            <div className="project-top">
              <div className="project-meta-left">
                <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
                {p.badge && <span className="project-badge">{p.badge}</span>}
              </div>
              <div className="project-links">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-link"
                    aria-label={`${p.title} — source code`}
                  >
                    <Icon name="github" size={17} />
                  </a>
                )}
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-link"
                    aria-label={`${p.title} — live demo`}
                  >
                    <Icon name="arrowUpRight" size={17} />
                  </a>
                )}
              </div>
            </div>

            {p.year && <span className="project-year">{p.year}</span>}
            <h3>{p.title}</h3>
            {p.subtitle && <p className="project-subtitle">{p.subtitle}</p>}
            <p className="project-desc">{p.description}</p>

            {p.note && (
              <p className="project-note">
                <Icon name="lock" size={14} /> {p.note}
              </p>
            )}

            <ul className="tech-tags">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
