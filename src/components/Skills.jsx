import { skillGroups, sectionMeta } from '../data/profile.js'
import Icon from './Icons.jsx'

export default function Skills() {
  const meta = sectionMeta.skills

  return (
    <section id="skills" className="section reveal">
      <div className="section-head">
        <p className="section-kicker">{meta.kicker}</p>
        <h2 className="section-title">{meta.title}</h2>
      </div>

      <div className="cards-grid stagger">
        {skillGroups.map((group) => (
          <div key={group.title} className={`card accent-${group.accent || 'violet'}`}>
            <div className="skill-head">
              <span className="skill-icon"><Icon name={group.icon} size={19} /></span>
              <h3>{group.title}</h3>
            </div>
            <ul className="skill-list">
              {group.skills.map((s) => (
                <li key={s} className="skill-badge">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}