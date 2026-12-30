import gsap from 'gsap'
import { isHandheld } from '@/hooks/motion'

/**
 * Runs a scene's `update(deltaSeconds)` on GSAP's shared ticker.
 * On handhelds the decorative beats step at ~30fps so DOM/SVG repaints use half the main-thread time.
 */
export function addSceneTicker(update: (dtSeconds: number) => void) {
  const minMs = isHandheld() ? 1000 / 30 : 0
  let elapsed = 0
  const tick = (_time: number, deltaMs: number) => {
    elapsed += deltaMs
    if (minMs && elapsed < minMs - 1) return
    const dt = elapsed / 1000
    elapsed = 0
    update(dt)
  }
  gsap.ticker.add(tick)
  return () => gsap.ticker.remove(tick)
}
