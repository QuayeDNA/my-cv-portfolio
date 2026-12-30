import { useEffect, useRef } from 'react'
import { prefersReduced } from '@/hooks/motion'
import { addSceneTicker } from '../../sceneTicker'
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
    return addSceneTicker((dt) => {
      clock.current = (clock.current + dt) % DURATION
      paint(el, clock.current)
    })
  }, [active])

  return (
    <div ref={box} className={`wi-sw wi-mob-scene${active ? ' is-on' : ''}`}>
      <MobileView />
    </div>
  )
}
