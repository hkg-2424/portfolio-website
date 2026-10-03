import { useEffect, useMemo, useState } from 'react'
import { codingProfiles } from '../data/profile.js'
import cpFetchers from '../lib/cpStats.js'

// ============================================================
//  useCodingStats
//
//  Starts from the saved values in profile.js (so the page always
//  renders correctly with zero network), then upgrades each
//  platform to live data when its API answers.
//
//  Returns one enriched record per platform:
//    { ...cp, peakRating, peakRank, solved, live }
//  `live` is true when the numbers came from the network.
// ============================================================
export default function useCodingStats() {
  const [live, setLive] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const tasks = codingProfiles
      .filter((cp) => cpFetchers[cp.key] && cp.handle)
      .map(async (cp) => {
        try {
          const data = await cpFetchers[cp.key]({ handle: cp.handle })
          if (!cancelled && data) {
            setLive((prev) => ({ ...prev, [cp.key]: data }))
          }
        } catch {
          // Network blocked / rate-limited — keep the saved values.
        }
      })

    if (tasks.length === 0) {
      setLoading(false)
      return () => { cancelled = true }
    }

    Promise.allSettled(tasks).then(() => {
      if (!cancelled) setLoading(false)
    })

    return () => { cancelled = true }
  }, [])

  return useMemo(
    () =>
      codingProfiles.map((cp) => {
        const f = live[cp.key]
        return {
          ...cp,
          peakRating: f?.peakRating ?? cp.peakRating ?? null,
          peakRank: f?.peakRank ?? cp.peakRank ?? null,
          currentRating: f?.currentRating ?? cp.currentRating ?? null,
          solved: f?.solved ?? cp.solved ?? null,
          live: Boolean(f),
        }
      }),
    [live]
  )
}