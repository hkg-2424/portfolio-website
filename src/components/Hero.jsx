import { profile, socials } from '../data/profile.js'
import { fmtCount } from '../lib/cpStats.js'
import Icon from './Icons.jsx'

const [role, at] = profile.tagline.split(' at ')
const lastName = profile.name.split(' ').slice(1).join(' ')

export default function Hero({ cpProfiles = [] }) {
  const github = socials.find((s) => s.platform === 'GitHub')
  const byKey = Object.fromEntries(cpProfiles.map((p) => [p.key, p]))

  const line = (prop, value, isNum = false) => (
    <div>
      &nbsp;&nbsp;<span className="t-prop">{prop}</span><span className="t-punc">:</span>{' '}
      <span className={isNum ? 't-num' : 't-str'}>{value}</span><span className="t-punc">,</span>
    </div>
  )

  return (
    <section id="home" className="hero">
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />
      <div className="orb orb-3" aria-hidden="true" />

      <div className="hero-inner">
        {/* ---------- Left: the pitch ---------- */}
        <div>
          <p className="hero-badge hero-enter d1">
            <span className="pulse-dot" aria-hidden="true" />
            {profile.availability}
          </p>

          <h1 className="hero-name hero-enter d2">
            {profile.name.split(' ')[0]} <span className="accent">{lastName}</span>
          </h1>

          <p className="hero-role hero-enter d3">
            {role} <span>at {at}</span>
          </p>

          <p className="hero-desc hero-enter d4">{profile.heroIntro}</p>

          <div className="hero-actions hero-enter d5">
            <a href="#projects" className="btn btn-primary">
              View my work <Icon name="arrowDown" size={16} />
            </a>
            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Icon name="resume" size={16} /> Résumé
            </a>
            {github && (
              <a href={github.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Icon name="github" size={16} /> GitHub
              </a>
            )}
          </div>
        </div>

        {/* ---------- Right: code card ---------- */}
        <div className="terminal hero-enter d5" aria-hidden="true">
          <div className="terminal-bar">
            <span className="terminal-dots"><i /><i /><i /></span>
            <span className="terminal-file">profile.ts</span>
          </div>
          <div className="terminal-body">
            <div><span className="t-key">const</span> <span className="t-prop">harsh</span> <span className="t-punc">=</span> <span className="t-punc">{'{'}</span></div>
            {line('role', "'Competitive Programmer'")}
            {line('education', "'IIT (ISM) Dhanbad'")}
            {line('internship', "'SLB — Navi Mumbai'")}
            {line('focus', "'full-stack · data · realtime'")}
            {line('leetcode', fmtCount(byKey.leetcode?.peakRating ?? 1800), true)}
            {line('codechef', fmtCount(byKey.codechef?.peakRating ?? 1577), true)}
            {line('codeforces', fmtCount(byKey.codeforces?.peakRating ?? 1253), true)}
            {line('status', "'open to internships'")}
            <div><span className="t-punc">{'}'}</span><span className="t-cursor" /></div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll to About">
        <Icon name="chevronDown" size={20} />
      </a>
    </section>
  )
}