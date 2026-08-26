import { about } from '../data/profile.js'

export default function About() {
  return (
    <section id="about" className="section reveal">
      <h2 className="section-title">About Me</h2>
      <div className="about-grid">
        {about.paragraphs.map((p, i) => (
          <p key={i} className={i === 0 ? 'lead' : ''}>{p}</p>
        ))}
      </div>
    </section>
  )
}
