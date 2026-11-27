import { achievements, sectionMeta } from '../data/profile.js'
import Icon from './Icons.jsx'

export default function Achievements() {
  const meta = sectionMeta.achievements || {
    kicker: 'Recognitions & Ratings',
    title: 'Honors & Achievements',
  }

  return (
    <section id="achievements" className="section reveal">
      <div className="section-head">
        <p className="section-kicker">{meta.kicker}</p>
        <h2 className="section-title">{meta.title}</h2>
      </div>

      <div className="achievements-grid stagger">
        {achievements.map((item) => (
          <div key={item.title} className="achievement-card card">
            <div className="achievement-top">
              <span className="achievement-badge">{item.badge}</span>
              <span className="achievement-date">{item.date}</span>
            </div>

            <div className="achievement-content">
              <span className="achievement-icon">
                <Icon name={item.icon || 'award'} size={22} />
              </span>
              <div>
                <h3 className="achievement-title">{item.title}</h3>
                <p className="achievement-issuer">{item.issuer}</p>
                <p className="achievement-detail">{item.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
