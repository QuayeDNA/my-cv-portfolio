import { useEffect, useRef } from 'react'
import { prefersReduced } from '@/hooks/motion'
import { addSceneTicker } from '../../sceneTicker'
import { paint } from '../print/paint'
import { PrintView } from '../print/PrintView'
import { DURATION, POSTER_T, frameAt } from '../print/script'

/** Scene 3: print & layout. Clock + paint only; the beat lives in print/script.ts. */
export function PrintScene({ active }: { active: boolean }) {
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
    return addSceneTicker((dt) => {
      clock.current = (clock.current + dt) % DURATION
      paint(svg, clock.current)
    })
  }, [active])

  return (
    <div ref={box} className="wi-d-scene">
      <PrintView initial={frameAt(POSTER_T)} />
    </div>
  )
}
