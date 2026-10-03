import { sectionMeta } from '../data/profile.js'
import { barPct, fmtCount, sumSolved } from '../lib/cpStats.js'
import Icon from './Icons.jsx'

export default function CompetitiveProfiles({ profiles = [] }) {
  const meta = sectionMeta['coding-profiles']
  const total = sumSolved(profiles)

  return (
    <section id="coding-profiles" className="section reveal">
      <div className="section-head">
        <p className="section-kicker">{meta.kicker}</p>
        <h2 className="section-title">{meta.title}</h2>
      </div>

      <div className="cards-grid stagger">
        {profiles.map((cp) => (
          <a
            key={cp.platform}
            href={cp.url}
            target="_blank"
            rel="noreferrer"
            className={`card profile-card platform-${cp.key}`}
          >
            <span className="profile-icon" aria-hidden="true">{cp.icon}</span>
            <h3>{cp.platform}</h3>
            <p className="profile-handle">@{cp.handle}</p>

            <p className="profile-rating">
              {cp.peakRating ? fmtCount(cp.peakRating) : '—'}
              <span className="profile-rating-label">peak rating</span>
            </p>

            <p className="profile-meta">
              {cp.solved ? `${fmtCount(cp.solved)}+ solved` : 'Problems solved —'}
              {cp.peakRank && (
                <>
                  <span className="profile-dot" aria-hidden="true">·</span>
                  best rank: {cp.peakRank}
                </>
              )}
            </p>

            <div
              className="rating-bar"
              role="img"
              aria-label={`${cp.platform} peak rating ${cp.peakRating}`}
            >
              <span
                className="rating-bar-fill"
                style={{ '--bar-width': `${barPct(cp.peakRating, cp.barScale)}%` }}
              />
            </div>

            <span className="profile-visit">
              View profile <Icon name="arrowUpRight" size={13} />
            </span>
          </a>
        ))}
      </div>

      <p className="cp-total">
        <strong>{fmtCount(total)}+</strong> problems solved across LeetCode, Codeforces and
        CodeChef. Ratings shown are the highest ever achieved.
      </p>
    </section>
  )
}