import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReduced } from '@/hooks/motion'
import { paint } from '../racer/paint'
import { RacerView } from '../racer/RacerView'
import { DURATION, POSTER_T, frameAt } from '../racer/script'

/** Scene 3: flat-vector pseudo-3D racer. Same pattern as the other scenes: scripted by time, painted per tick. */
export function RacerScene({ active }: { active: boolean }) {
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
    <div ref={box} className="wi-p-box">
      <RacerView initial={frameAt(POSTER_T)} />
    </div>
  )
}