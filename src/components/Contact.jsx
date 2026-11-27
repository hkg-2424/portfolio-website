import { useState } from 'react'
import { profile, socials, contact, sectionMeta } from '../data/profile.js'
import Icon from './Icons.jsx'

const iconFor = { GitHub: 'github', LinkedIn: 'linkedin', Email: 'mail' }

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const meta = sectionMeta.contact
  const linkedin = socials.find((s) => s.platform === 'LinkedIn')

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="section contact-section reveal">
      <div className="section-head">
        <p className="section-kicker">{meta.kicker}</p>
        <h2 className="section-title">{meta.title}</h2>
      </div>

      <p className="contact-text">{contact.text}</p>

      <div className="contact-actions">
        {linkedin && (
          <a
            href={linkedin.url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary contact-btn"
          >
            <Icon name="linkedin" size={17} /> Connect on LinkedIn
          </a>
        )}
        <a
          href={`mailto:${profile.email}`}
          className="btn btn-ghost contact-btn"
        >
          <Icon name="mail" size={17} /> Send an Email
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="btn btn-ghost contact-btn"
        >
          {copied ? <Icon name="check" size={16} /> : <Icon name="copy" size={16} />}
          {copied ? 'Email Copied!' : 'Copy Email Address'}
        </button>
      </div>

      <div className="contact-details">
        <p className="contact-info-pill">
          <Icon name="pin" size={14} /> {profile.location}
        </p>
        <p className="contact-info-pill">
          <Icon name="cap" size={14} /> IIT (ISM) Dhanbad · Adm: {profile.admNo}
        </p>
        <a
          href={profile.resumeFile}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-info-pill contact-resume-link"
          download="Harshkumar_Gupta_Resume.pdf"
        >
          <Icon name="download" size={14} /> Download CV (PDF)
        </a>
      </div>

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
