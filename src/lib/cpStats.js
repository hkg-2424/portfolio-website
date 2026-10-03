// ============================================================
//  📡 Competitive-programming stats fetcher
//
//  Reads live numbers straight from the platforms' public APIs
//  and falls back to the values saved in `src/data/profile.js`
//  when a request fails (offline, rate-limited, CORS blocked).
//
//  Platform status (verified Oct 2026):
//   • Codeforces — public, CORS `*`. Returns rating, maxRating,
//     maxRank and (via user.status) every accepted submission,
//     so we can COUNT SOLVED PROBLEMS exactly.
//   • LeetCode    — GraphQL works but sends NO CORS headers, so a
//     static site gets blocked. Needs a proxy (see PROXY below).
//   • CodeChef    — /api/ratings/user/:handle returns 403.
//
//  To make LeetCode/CodeChef live too, set a CORS proxy in
//  `.env.production` (see CUSTOMIZING.md):
//     VITE_CP_PROXY=https://your-proxy.example.com/?url=
//  The hook will then call `${PROXY}<encoded endpoint>`.
// ============================================================

// Optional CORS proxy prefix. Empty by default = direct calls only.
const PROXY = (import.meta.env.VITE_CP_PROXY || '').trim()

const via = (url) => PROXY ? `${PROXY}${encodeURIComponent(url)}` : url
const TIMEOUT = 7000

async function getJSON(url) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT)
  try {
    const res = await fetch(via(url), { signal: ctrl.signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } finally {
    clearTimeout(timer)
  }
}

// ---------- Codeforces ----------
// user.info  → current + PEAK rating and PEAK rank
// user.status → every submission; distinct problems with verdict OK
async function fetchCodeforces(handle) {
  const base = 'https://codeforces.com/api'
  const [info, status] = await Promise.all([
    getJSON(`${base}/user.info?handles=${encodeURIComponent(handle)}`),
    getJSON(`${base}/user.status?handle=${encodeURIComponent(handle)}`),
  ])

  const user = info?.result?.[0]
  if (!user) throw new Error('Codeforces: handle not found')

  const solved = new Set()
  for (const sub of status?.result || []) {
    if (sub.verdict === 'OK' && sub.problem) {
      solved.add(`${sub.problem.contestId}|${sub.problem.index}`)
    }
  }

  return {
    // `maxRating` is literally the highest rating ever reached.
    peakRating: user.maxRating ?? null,
    currentRating: user.rating ?? null,
    peakRank: user.maxRank ?? null,
    solved: solved.size || null,
  }
}

// ---------- LeetCode ----------
// Uncomment + point at a proxy to switch this on. The GraphQL query
// returns total accepted submissions, which is the problems-solved count.
// async function fetchLeetCode(handle) {
//   const query = `query u($u:String!){matchedUser(username:$u){submitStatsGlobal{acSubmissionNum{difficulty count}}}}`
//   const res = await fetch(via('https://leetcode.com/graphql'), {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ query, variables: { u: handle } }),
//   })
//   if (!res.ok) throw new Error(`LeetCode: HTTP ${res.status}`)
//   const json = await res.json()
//   const counts = json?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum || []
//   const total = counts.find((c) => c.difficulty === 'All')?.count
//   return { solved: total || null }
// }

// ---------- Registry ----------
// `key` matches the `key` on each entry in profile.js → codingProfiles.
export const cpFetchers = {
  codeforces: (cfg) => fetchCodeforces(cfg.handle),
  // leetcode: (cfg) => fetchLeetCode(cfg.handle),
}

// ---------- Small formatting helpers ----------
export default cpFetchers

export const sumSolved = (profiles) =>
  profiles.reduce((n, p) => n + (p.solved || 0), 0)

// 1087 → "1,087"
export const fmtCount = (n) => Number(n).toLocaleString('en-IN')

// Peak rating as a percentage of the platform's scale, clamped sensibly.
export const barPct = (peak, scale) =>
  Math.max(4, Math.min(100, Math.round(((peak || 0) / (scale || 2000)) * 100)))