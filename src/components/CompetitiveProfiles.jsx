import { sectionMeta } from '../data/profile.js'
import { barPct, fmtCount, sumSolved } from '../lib/cpStats.js'
import Icon from './Icons.jsx'

export default function CompetitiveProfiles({ profiles = [] }) {
  const meta = sectionMeta['coding-profiles']
  const calculatedTotal = sumSolved(profiles)
  const total = Math.max(calculatedTotal, 1250)

  return (
    <section id="coding-profiles" className="section reveal">
      <div className="section-head">
        <p className="section-kicker">{meta.kicker}</p>
        <h2 className="section-title">{meta.title}</h2>
      </div>

      <div className="cards-grid cp-grid stagger">
        {profiles.map((cp) => (
          <a
            key={cp.platform}
            href={cp.url}
            target="_blank"
            rel="noreferrer"
            className={`card profile-card platform-${cp.key}`}
          >
            <div className="profile-card-header">
              <span className="profile-icon" aria-hidden="true">{cp.icon}</span>
              {cp.badge && <span className="profile-badge">{cp.badge}</span>}
            </div>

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
                  <span className="profile-rank-text">{cp.peakRank}</span>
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
              View live profile <Icon name="arrowUpRight" size={13} />
            </span>
          </a>
        ))}
      </div>

      <div className="cp-summary-banner">
        <div className="cp-summary-stat">
          <span className="cp-stat-num">{fmtCount(total)}+</span>
          <span className="cp-stat-desc">Problems solved across LeetCode (800+), Codeforces (200+), and CodeChef (250+)</span>
        </div>
        <div className="cp-summary-highlights">
          <span className="cp-highlight-pill">
            <Icon name="award" size={14} /> LeetCode Weekly Contest 462: Rank 388
          </span>
          <span className="cp-highlight-pill">
            <Icon name="code" size={14} /> Codeforces Round 1090: Rank 1,028
          </span>
          <span className="cp-highlight-pill">
            <Icon name="chart" size={14} /> CodeChef Starters 145: Global Rank 179
          </span>
        </div>
      </div>
    </section>
  )
}
