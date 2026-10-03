import { profile, socials, contact, sectionMeta } from '../data/profile.js'
import Icon from './Icons.jsx'

const iconFor = { GitHub: 'github', LinkedIn: 'linkedin', Email: 'mail' }

export default function Contact() {
  const meta = sectionMeta.contact
  const linkedin = socials.find((s) => s.platform === 'LinkedIn')

  return (
    <section id="contact" className="section contact-section reveal">
      <div className="section-head">
        <p className="section-kicker">{meta.kicker}</p>
        <h2 className="section-title">{meta.title}</h2>
      </div>

      <p className="contact-text">{contact.text}</p>

      <div className="contact-actions">
        {linkedin && (
          <a href={linkedin.url} target="_blank" rel="noreferrer" className="btn btn-primary contact-btn">
            <Icon name="linkedin" size={17} /> Message me on LinkedIn
          </a>
        )}
        <a href={`mailto:${profile.email}`} className="btn btn-ghost contact-btn">
          <Icon name="mail" size={17} /> Send an email
        </a>
      </div>

      <p className="contact-location"><Icon name="pin" size={14} /> {profile.location}</p>

      <ul className="social-links">
        {socials.map((s) => (
          <li key={s.platform}>
            <a href={s.url} target="_blank" rel="noreferrer">
              <Icon name={iconFor[s.platform] || 'arrowUpRight'} size={15} />
              {s.platform}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}