import { timeline, sectionMeta } from '../data/profile.js'
import Icon from './Icons.jsx'

export default function Experience() {
  const meta = sectionMeta.experience

  const iconForType = (type) => {
    switch (type?.toLowerCase()) {
      case 'research':
        return 'brain'
      case 'experience':
        return 'briefcase'
      case 'education':
        return 'cap'
      case 'certification':
        return 'cert'
      case 'achievement':
        return 'rocket'
      case 'leadership':
        return 'globe'
      default:
        return 'code'
    }
  }

  return (
    <section id="experience" className="section reveal">
      <div className="section-head">
        <p className="section-kicker">{meta.kicker}</p>
        <h2 className="section-title">{meta.title}</h2>
      </div>

      <ol className="timeline stagger">
        {timeline.map((item) => (
          <li key={item.year + item.title} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true">
              <Icon name={iconForType(item.type)} size={12} />
            </span>
            <div className="timeline-top">
              <span className="timeline-year">{item.year}</span>
              {item.type && (
                <span className={`timeline-type type-${item.type.toLowerCase()}`}>
                  {item.type}
                </span>
              )}
            </div>
            <h3>{item.title}</h3>
            <p className="timeline-subtitle">{item.subtitle}</p>
            <p className="timeline-desc">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
