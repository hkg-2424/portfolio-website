import { useEffect } from 'react'

// ============================================================
//  useBackdropScroll
//
//  Drives a set of fixed, full-screen background "scenes" so the
//  page reads like a film: as you scroll, one scene dissolves into
//  the next. Nothing ever MOVES — only `opacity` changes, and the
//  two adjacent scenes always sum to 1 so the page never flickers
//  brighter or darker mid-dissolve.
//
//  Each scene fades across the gap between two section centres,
//  so the transition happens in the whitespace between sections
//  rather than on top of readable text.
//
//  Opacities are written straight to the DOM (no setState) so
//  scrolling never triggers a React render.
// ============================================================

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

// Smoothstep — an ease-in-out curve, so the dissolve starts and
// ends gently instead of snapping.
const smooth = (t) => t * t * (3 - 2 * t)

export default function useBackdropScroll(sectionIds, containerRef) {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scenes = Array.from(container.children)
    let frame = 0

    // Respect the OS setting: freeze on the first scene rather than
    // cross-fading while the page scrolls.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    const paint = (opacities) => {
      for (let i = 0; i < scenes.length; i += 1) {
        scenes[i].style.opacity = opacities[i].toFixed(3)
      }
    }

    const compute = () => {
      frame = 0

      const vh = window.innerHeight
      const scrollY = window.scrollY

      // Scroll position (in document coords) at which each section
      // sits dead centre of the viewport.
      const centers = sectionIds.map((id) => {
        const el = document.getElementById(id)
        if (!el) return 0
        return el.getBoundingClientRect().top + scrollY + el.offsetHeight / 2 - vh / 2
      })

      const out = sectionIds.map(() => 0)

      if (reduce.matches) {
        out[0] = 1
        paint(out)
        return
      }

      if (scrollY <= centers[0]) {
        out[0] = 1
      } else if (scrollY >= centers[centers.length - 1]) {
        out[out.length - 1] = 1
      } else {
        for (let i = 0; i < centers.length - 1; i += 1) {
          const from = centers[i]
          const to = centers[i + 1]
          if (scrollY >= from && scrollY <= to) {
            const t = smooth(clamp((scrollY - from) / Math.max(1, to - from), 0, 1))
            out[i] = 1 - t
            out[i + 1] = t
            break
          }
        }
      }

      paint(out)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(compute)
    }

    // Elements change height as fonts load and content reflows, so
    // re-measure rather than trusting the first read.
    const ro = new ResizeObserver(onScroll)

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) ro.observe(el)
    }

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      ro.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, sectionIds.join('|')])
}