import { useEffect, useRef } from 'react'
import { prefersReduced } from '@/hooks/motion'
import { addSceneTicker } from '../../sceneTicker'
import { paint } from '../social/paint'
import { SocialView } from '../social/SocialView'
import { DURATION, POSTER_T, frameAt } from '../social/script'

/** Scene 2: social. Clock + paint only; the beat lives in social/script.ts. */
export function SocialScene({ active }: { active: boolean }) {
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
      <SocialView initial={frameAt(POSTER_T)} />
    </div>
  )
}
