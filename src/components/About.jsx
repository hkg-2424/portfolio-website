import { about, sectionMeta } from '../data/profile.js'
import { fmtCount, sumSolved } from '../lib/cpStats.js'
import Icon from './Icons.jsx'

export default function About({ cpProfiles = [] }) {
  const meta = sectionMeta.about
  // Pull the live problems-solved total into the {{totalSolved}} token.
  const total = fmtCount(sumSolved(cpProfiles))
  const paragraphs = about.paragraphs.map((p) =>
    p.replace('{{totalSolved}}', total)
  )
  const [lead, ...rest] = paragraphs

  return (
    <section id="about" className="section reveal">
      <div className="section-head">
        <p className="section-kicker">{meta.kicker}</p>
        <h2 className="section-title">{meta.title}</h2>
      </div>

      <p className="about-lead">{lead}</p>

      <div className="about-body">
        {rest.map((p, i) => <p key={i}>{p}</p>)}
      </div>

      <div className="highlights stagger">
        {about.highlights.map((h) => (
          <div className="highlight-card" key={h.label}>
            <span className="highlight-icon"><Icon name={h.icon} size={18} /></span>
            <span className="highlight-text">
              <span className="highlight-label">{h.label}</span>
              <span className="highlight-detail">{h.detail}</span>
            </span>
          </div>
        ))}
      </div>

      <p className="about-note">Currently building and learning in Dhanbad, India</p>
    </section>
  )
}