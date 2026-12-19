import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReduced } from '@/hooks/motion'
import { paint } from '../identity/paint'
import { IdentityView } from '../identity/IdentityView'
import type { BrandLockupHandle } from '../identity/BrandLockup'
import { DURATION, POSTER_T, frameAt } from '../identity/script'

/**
 * Scene 1: brand identity. The 6s beat is a pure function of time (identity/script.ts);
 * this component advances a clock, paints the SVG layers and seeks the real lockup timeline.
 */
export function IdentityScene({ active }: { active: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const lock = useRef<BrandLockupHandle | null>(null)
  const clock = useRef(POSTER_T)

  useEffect(() => {
    const root = box.current
    if (!root) return
    if (!active || prefersReduced()) {
      const t = prefersReduced() ? POSTER_T : clock.current
      paint(root, t)
      lock.current?.seek(t)
      return
    }
    clock.current = 0
    const tick = (_time: number, deltaMs: number) => {
      clock.current = (clock.current + deltaMs / 1000) % DURATION
      paint(root, clock.current)
      lock.current?.seek(clock.current)
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [active])

  return (
    <div ref={box} className="wi-d-scene">
      <IdentityView initial={frameAt(POSTER_T)} lockRef={lock} />
    </div>
  )
}
