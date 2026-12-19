import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReduced } from '@/hooks/motion'
import { paint } from '../web/paint'
import { WebView } from '../web/WebView'
import { DURATION, POSTER_T } from '../web/script'

/** Scene 1: web. Clock + paint only; the beat lives in web/script.ts. */
export function WebScene({ active }: { active: boolean }) {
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
    <div ref={box} className={`wi-sw wi-web${active ? ' is-on' : ''}`}>
      <WebView />
    </div>
  )
}
