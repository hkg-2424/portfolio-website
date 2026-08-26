import { skillGroups } from '../data/profile.js'

export default function Skills() {
  return (
    <section id="skills" className="section reveal">
      <h2 className="section-title">Skills</h2>
      <div className="cards-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="card">
            <h3>{group.title}</h3>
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
