import { useState } from 'react'
import { profile, socials } from '../data/profile.js'
import { fmtCount } from '../lib/cpStats.js'
import Icon from './Icons.jsx'

export default function Hero({ cpProfiles = [] }) {
  const [activeTab, setActiveTab] = useState('profile.ts')
  const [copied, setCopied] = useState(false)
  const github = socials.find((s) => s.platform === 'GitHub')
  const linkedin = socials.find((s) => s.platform === 'LinkedIn')
  const byKey = Object.fromEntries(cpProfiles.map((p) => [p.key, p]))

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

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
        <div className="hero-content">
          <div className="hero-badges hero-enter d1">
            <span className="hero-badge">
              <span className="pulse-dot" aria-hidden="true" />
              {profile.availability}
            </span>
            <span className="hero-subbadge">
              <Icon name="cap" size={13} /> IIT (ISM) Dhanbad
            </span>
          </div>

          <h1 className="hero-name hero-enter d2">
            Harshkumar <span className="accent">Gupta</span>
          </h1>

          <p className="hero-role hero-enter d3">
            M.Tech CSE & B.Tech <span>· IIT (ISM) Dhanbad</span>
          </p>

          <p className="hero-desc hero-enter d4">
            {profile.heroIntro}
          </p>

          {/* Quick Metrics Bar */}
          <div className="hero-metrics hero-enter d4">
            <div className="metric-pill">
              <span className="metric-val">1,250+</span>
              <span className="metric-lbl">CP Problems Solved</span>
            </div>
            <div className="metric-pill">
              <span className="metric-val">1,856</span>
              <span className="metric-lbl">LeetCode Peak</span>
            </div>
            <div className="metric-pill">
              <span className="metric-val">95%</span>
              <span className="metric-lbl">SOP Search Cut @ SLB</span>
            </div>
            <div className="metric-pill">
              <span className="metric-val">7M+</span>
              <span className="metric-lbl">ISRO Lunar Spectra</span>
            </div>
          </div>

          <div className="hero-actions hero-enter d5">
            <a href="#projects" className="btn btn-primary">
              Explore Work <Icon name="arrowDown" size={16} />
            </a>
            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
              download="Harshkumar_Gupta_Resume.pdf"
            >
              <Icon name="download" size={16} /> Download Résumé
            </a>
            {github && (
              <a href={github.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Icon name="github" size={16} /> GitHub
              </a>
            )}
            {linkedin && (
              <a href={linkedin.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Icon name="linkedin" size={16} /> LinkedIn
              </a>
            )}
          </div>
        </div>

        {/* ---------- Right: code card ---------- */}
        <div className="terminal-wrapper hero-enter d5">
          <div className="terminal" role="region" aria-label="Interactive Code Preview">
            <div className="terminal-bar">
              <div className="terminal-dots">
                <i /><i /><i />
              </div>
              <div className="terminal-tabs">
                <button
                  type="button"
                  className={`tab-btn ${activeTab === 'profile.ts' ? 'active' : ''}`}
                  onClick={() => setActiveTab('profile.ts')}
                >
                  profile.ts
                </button>
                <button
                  type="button"
                  className={`tab-btn ${activeTab === 'thesis.py' ? 'active' : ''}`}
                  onClick={() => setActiveTab('thesis.py')}
                >
                  thesis.py
                </button>
              </div>
              <button
                type="button"
                className="terminal-copy-btn"
                onClick={copyEmail}
                title="Copy Email"
                aria-label="Copy Email"
              >
                {copied ? <Icon name="check" size={13} /> : <Icon name="copy" size={13} />}
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>
            </div>

            <div className="terminal-body">
              {activeTab === 'profile.ts' ? (
                <>
                  <div>
                    <span className="t-key">const</span> <span className="t-prop">engineer</span>{' '}
                    <span className="t-punc">=</span> <span className="t-punc">{'{'}</span>
                  </div>
                  {line('name', "'Harshkumar Gupta'")}
                  {line('degrees', "['M.Tech CSE (7.96)', 'B.Tech PE (8.27)']")}
                  {line('institute', "'IIT (ISM) Dhanbad'")}
                  {line('internship', "'SLB Navi Mumbai (A&I Hub)'")}
                  {line('focus', "'VLMs · Realtime Systems · CP'")}
                  {line('leetcodePeak', fmtCount(byKey.leetcode?.peakRating ?? 1856), true)}
                  {line('codechefPeak', fmtCount(byKey.codechef?.peakRating ?? 1577), true)}
                  {line('codeforces', "'Pupil (1,253)'")}
                  {line('totalSolved', fmtCount(1250), true)}
                  {line('status', "'Open to Internships & Roles'")}
                  <div>
                    <span className="t-punc">{'}'}</span>
                    <span className="t-cursor" />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <span className="t-key">import</span> <span className="t-prop">torch</span>,{' '}
                    <span className="t-prop">transformers</span>
                  </div>
                  <div className="t-comment"># M.Tech Thesis: Medical Prescription Extraction</div>
                  <div>
                    <span className="t-key">class</span> <span className="t-str">PrescriptionVLM</span>
                    <span className="t-punc">:</span>
                  </div>
                  <div>
                    &nbsp;&nbsp;<span className="t-key">def</span>{' '}
                    <span className="t-prop">extract_entities</span>
                    <span className="t-punc">(</span>
                    <span className="t-num">image</span>
                    <span className="t-punc">):</span>
                  </div>
                  <div>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="t-prop">ocr_tokens</span> = parse_handwriting(image)
                  </div>
                  <div>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="t-prop">dosage_map</span> = vlm_reasoning(ocr_tokens)
                  </div>
                  <div>
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="t-key">return</span> structured_entities(dosage_map)
                  </div>
                  <div><span className="t-cursor" /></div>
                </>
              )}
            </div>

            <div className="terminal-footer">
              <span className="terminal-status-dot" />
              <span>Python 3.12 · PyTorch · TypeScript · React 18</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll to About">
        <Icon name="chevronDown" size={20} />
      </a>
    </section>
  )
}
