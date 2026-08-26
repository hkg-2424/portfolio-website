import { profile, socials } from '../data/profile.js'

export default function Contact() {
  return (
    <section id="contact" className="section contact-section reveal">
      <h2 className="section-title">Get In Touch</h2>
      <p className="contact-text">
        I'm open to internships, collaborations and interesting conversations.
        Feel free to reach out!
      </p>
      <a href={`mailto:${profile.email}`} className="btn btn-primary contact-btn">
        Say Hello 👋
      </a>
      <p className="contact-email">{profile.email}</p>
      <p className="contact-location">📍 {profile.location}</p>
      <ul className="social-links">
        {socials.map((s) => (
          <li key={s.platform}>
            <a href={s.url} target="_blank" rel="noreferrer">{s.platform}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
