import { useLayoutEffect, useRef, type RefObject } from 'react'
import { AnimatedWordmark } from '@/components/brand/AnimatedWordmark'
import { buildReveal, type RevealTimes } from '@/components/brand/reveal'
import { isHandheld } from '@/hooks/motion'
import { clamp01 } from '../../ease'
import { DURATION, POSTER_T, frameAt } from './script'

export type BrandLockupHandle = { seek: (t: number) => void }

/** The real DNA-Studios lockup, revealed inside the 6s beat: draw 1.0s, square 2.2s, wordmark swell 3.6s. */
const TIMES: RevealTimes = {
  drawAt: [1.0, 1.08, 1.16],
  thickenAt: [1.55, 1.62, 1.69],
  scaleAt: 1.4,
  swellAt: 3.6,
  squareAt: 2.2,
  pingAt: 2.25,
  total: DURATION,
}

/**
 * HTML layer over the identity artboard (between the base SVG and the cursor/file overlay).
 * The scene clock seeks its timeline so the lockup stays in lock-step with the 6s script.
 */
export function BrandLockup({ lockRef }: { lockRef: RefObject<BrandLockupHandle | null> }) {
  const inner = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = inner.current
    if (!el) return
    const tl = buildReveal(el, TIMES, !isHandheld())
    tl.progress(POSTER_T / DURATION)
    lockRef.current = {
      seek(t: number) {
        tl.progress(clamp01(t / DURATION))
        el.style.transform = `translateX(calc(${frameAt(t).markDX} * var(--u)))`
      },
    }
    return () => {
      tl.kill()
      lockRef.current = null
    }
  }, [lockRef])

  return (
    <div className="wi-id-lock">
      <span ref={inner} className="wi-id-lock-in">
        <AnimatedWordmark markHeight="calc(8 * var(--u))" />
      </span>
    </div>
  )
}
