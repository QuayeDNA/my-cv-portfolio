import { useEffect, useRef } from 'react'
import { prefersReduced } from '@/hooks/motion'
import { addSceneTicker } from '../../sceneTicker'
import { paint } from '@/components/arts/game/platformer/paint'
import { PlatformerView } from '@/components/arts/game/platformer/PlatformerView'
import { DURATION, POSTER_T, frameAt } from '@/components/arts/game/platformer/script'

/**
 * Scene 2: flat-vector platformer. The 6s beat is a pure function of time (platformer/script.ts);
 * this component just advances a clock and paints the SVG. Same pattern as the shooter.
 */
export function PlatformerScene({ active }: { active: boolean }) {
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
    <div ref={box} className="wi-p-box">
      <PlatformerView initial={frameAt(POSTER_T)} />
    </div>
  )
}