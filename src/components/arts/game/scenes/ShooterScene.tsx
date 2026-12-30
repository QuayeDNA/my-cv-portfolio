import { useEffect, useRef } from 'react'
import { prefersReduced } from '@/hooks/motion'
import { addSceneTicker } from '../../sceneTicker'
import { drawShooter, POSTER_T } from '@/components/arts/game/shooter/draw'
import { DURATION } from '@/components/arts/game/shooter/sim'
import { H, W } from '@/components/arts/game/shooter/pen'

/**
 * Scene 1: pixel-art side-scrolling shooter on a 160x90 canvas scaled up with `image-rendering: pixelated`.
 * The 6s beat is pre-simulated in shooter/sim.ts; this component only advances a clock and draws.
 */
export function ShooterScene({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const clock = useRef(POSTER_T)

  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (!ctx) return
    // paused or reduced motion: hold a good still frame (the beam mid-shot)
    if (!active || prefersReduced()) {
      drawShooter(ctx, prefersReduced() ? POSTER_T : clock.current)
      return
    }
    clock.current = 0
    return addSceneTicker((dt) => {
      clock.current = (clock.current + dt) % DURATION
      drawShooter(ctx, clock.current)
    })
  }, [active])

  return <canvas ref={ref} className="wi-g-canvas" width={W} height={H} />
}