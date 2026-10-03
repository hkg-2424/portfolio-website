import { useRef } from 'react'
import { backdropScenes } from '../data/profile.js'
import useBackdropScroll from '../hooks/useBackdropScroll.js'

// ============================================================
//  ScrollBackdrop
//
//  A fixed layer pinned behind everything, holding one gradient
//  "scene" per section. Scrolling cross-fades between them —
//  opacity only, never movement — so the background behaves like
//  a video dissolve instead of sliding around.
// ============================================================
export default function ScrollBackdrop() {
  const ref = useRef(null)
  const ids = backdropScenes.map((s) => s.id)
  useBackdropScroll(ids, ref)

  return (
    <div className="backdrop" ref={ref} aria-hidden="true">
      {backdropScenes.map((scene) => (
        <div key={scene.id} className={`backdrop-scene ${scene.theme}`} />
      ))}
    </div>
  )
}