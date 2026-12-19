import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReduced } from '@/hooks/motion'
import { paint } from '../identity/paint'
import { IdentityView } from '../identity/IdentityView'
import { DURATION, POSTER_T, frameAt } from '../identity/script'

/**
 * Scene 1: brand identity. The 6s beat is a pure function of time (identity/script.ts);
 * this component only advances a clock and paints the SVG. Mirrors the game scenes.
 */
export function IdentityScene({ active }: { active: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const clock = useRef(POSTER_T)

  useEffect(() => {
    const svg = box.current?.querySelector('svg')
    if (!svg) return
    if (!active || prefersReduced()) {
      paint(svg, prefersReduced() ? POSTER_T : clock.current)
      return
    }
    clock.current = 0
    const tick = (_time: number, deltaMs: number) => {
      clock.current = (clock.current + deltaMs / 1000) % DURATION
      paint(svg, clock.current)
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [active])

  return (
    <div ref={box} className="wi-d-scene">
      <IdentityView initial={frameAt(POSTER_T)} />
    </div>
  )
}
