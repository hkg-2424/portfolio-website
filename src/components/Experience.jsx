import { timeline } from '../data/profile.js'

export default function Experience() {
  return (
    <section id="experience" className="section reveal">
      <h2 className="section-title">Experience &amp; Education</h2>
      <ol className="timeline">
        {timeline.map((item) => (
          <li key={item.year + item.title} className="timeline-item">
            <span className="timeline-dot" data-type={item.type} />
            <div className="timeline-card">
              <span className="timeline-year">{item.year}</span>
              <h3>{item.title}</h3>
              <p className="timeline-subtitle">{item.subtitle}</p>
              <p className="timeline-desc">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
