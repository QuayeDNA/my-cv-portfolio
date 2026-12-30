import { useEffect, useRef } from 'react'
import { prefersReduced } from '@/hooks/motion'
import { addSceneTicker } from '../../sceneTicker'
import { paint } from '../desktop/paint'
import { DesktopView } from '../desktop/DesktopView'
import { DURATION, POSTER_T } from '../desktop/script'

/** Scene 3: desktop tool. Clock + paint only; the beat lives in desktop/script.ts. */
export function DesktopScene({ active }: { active: boolean }) {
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
    <div ref={box} className={`wi-sw wi-desk-scene${active ? ' is-on' : ''}`}>
      <DesktopView />
    </div>
  )
}
