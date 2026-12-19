import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReduced } from '@/hooks/motion'
import { paint } from '../mobile/paint'
import { MobileView } from '../mobile/MobileView'
import { DURATION, POSTER_T } from '../mobile/script'

/** Scene 2: mobile. Clock + paint only; the beat lives in mobile/script.ts. */
export function MobileScene({ active }: { active: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const clock = useRef(POSTER_T)

  useEffect(() => {
    const el = box.current
    if (!el) return
    if (!active || prefersReduced()) {
      paint(el, prefersReduced() ? POSTER_T : clock.current)
      return
    }
    clock.current = 0
    const tick = (_time: number, deltaMs: number) => {
      clock.current = (clock.current + deltaMs / 1000) % DURATION
      paint(el, clock.current)
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [active])

  return (
    <div ref={box} className={`wi-sw wi-mob-scene${active ? ' is-on' : ''}`}>
      <MobileView />
    </div>
  )
}
