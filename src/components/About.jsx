import { about, sectionMeta, profile } from '../data/profile.js'
import { fmtCount, sumSolved } from '../lib/cpStats.js'
import Icon from './Icons.jsx'

export default function About({ cpProfiles = [] }) {
  const meta = sectionMeta.about
  // Pull the live problems-solved total into the {{totalSolved}} token.
  const calculatedTotal = sumSolved(cpProfiles)
  const total = fmtCount(Math.max(calculatedTotal, 1250))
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

      <div className="about-grid">
        <div className="about-text-column">
          <p className="about-lead">{lead}</p>
          <div className="about-body">
            {rest.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="about-quick-card card">
          <div className="quick-card-head">
            <span className="quick-avatar">HG</span>
            <div>
              <h3>Harshkumar Gupta</h3>
              <p className="quick-sub">IIT (ISM) Dhanbad</p>
            </div>
          </div>
          <ul className="quick-list">
            <li>
              <span className="q-label">Program:</span>
              <span className="q-val">Dual Degree M.Tech (CSE) & B.Tech</span>
            </li>
            <li>
              <span className="q-label">CGPA:</span>
              <span className="q-val">7.96 (M.Tech) · 8.27 (B.Tech)</span>
            </li>
            <li>
              <span className="q-label">Industry Exp:</span>
              <span className="q-val">Petrotechnical Intern @ SLB</span>
            </li>
            <li>
              <span className="q-label">Thesis:</span>
              <span className="q-val">VLM Prescription Extraction</span>
            </li>
            <li>
              <span className="q-label">Algorithmic:</span>
              <span className="q-val">1,250+ Solved · LC 1,856</span>
            </li>
            <li>
              <span className="q-label">Location:</span>
              <span className="q-val">Dhanbad, Jharkhand, India</span>
            </li>
          </ul>
          <a
            href={profile.resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent btn-sm quick-resume-btn"
            download="Harshkumar_Gupta_Resume.pdf"
          >
            <Icon name="download" size={14} /> Download Updated Résumé
          </a>
        </div>
      </div>

      <div className="highlights stagger">
        {about.highlights.map((h) => (
          <div className="highlight-card" key={h.label}>
            <span className="highlight-icon">
              <Icon name={h.icon} size={18} />
            </span>
            <span className="highlight-text">
              <span className="highlight-label">{h.label}</span>
              <span className="highlight-detail">{h.detail}</span>
            </span>
          </div>
        ))}
      </div>

      <p className="about-note">
        Currently researching Vision-Language Models & building scalable systems at IIT (ISM) Dhanbad
      </p>
    </section>
  )
}
