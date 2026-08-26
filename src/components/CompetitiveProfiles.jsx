import { codingProfiles } from '../data/profile.js'

export default function CompetitiveProfiles() {
  return (
    <section id="coding-profiles" className="section reveal">
      <h2 className="section-title">Competitive Coding Profiles</h2>
      <div className="cards-grid profiles-grid">
        {codingProfiles.map((cp) => (
          <a
            key={cp.platform}
            href={cp.url}
            target="_blank"
            rel="noreferrer"
            className="card profile-card"
          >
            <span className="profile-icon">{cp.icon}</span>
            <h3>{cp.platform}</h3>
            <p className="profile-handle">{cp.handle}</p>
            <p className="profile-stat">{cp.stat}</p>
            <span className="profile-visit">Visit profile ↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}
