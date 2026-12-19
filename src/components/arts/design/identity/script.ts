import { backOut, easeInOut, easeOut, lerp, range } from '../../ease'

/**
 * Scene 1, brand identity. Pure function of time (0..6s) on a 56x40 artboard:
 * construction grid + guide circles, the real DNA-Studios lockup (its own timeline is
 * seeked from here), swatches, clear-space bracket, then a cursor nudge and a file tag.
 */
export const DURATION = 6
export const POSTER_T = 4.5

const SWATCH = { y: 25.5, size: 2.6, gap: 3.6, first: 24 }

export function frameAt(tIn: number) {
  const t = ((tIn % DURATION) + DURATION) % DURATION

  // 0.0-1.0 construction grid and two guide circles draw in around the mark
  const gridDraw = easeOut(range(t, 0, 0.9))
  const c1 = 100 * (1 - easeOut(range(t, 0.15, 1.0)))
  const c2 = 100 * (1 - easeOut(range(t, 0.25, 1.05)))
  const guideFade = lerp(1, 0.15, range(t, 2.6, 3.2))
  const gridOpacity = range(t, 0, 0.45) * guideFade

  // 2.6-3.6 swatches pop in with a stagger
  const swatches = Array.from({ length: 5 }, (_, i) => ({
    s: backOut(range(t, 2.6 + i * 0.12, 2.95 + i * 0.12)),
    o: range(t, 2.6, 2.8),
  }))

  // clear-space bracket flashes around the finished lockup
  const clearPulse = Math.sin(range(t, 4.0, 4.7) * Math.PI * 2)
  const clear = range(t, 4.0, 4.15) * (1 - range(t, 4.55, 4.7)) * (0.55 + 0.45 * Math.abs(clearPulse))

  // 5.0-6.0 cursor drags the lockup ~1.4u and releases; file tag appears
  const appear = range(t, 4.85, 5.0)
  const move = easeInOut(range(t, 4.85, 5.35))
  const drag = easeInOut(range(t, 5.45, 5.85))
  const markDX = 1.4 * drag
  const press = t >= 5.35 && t < 5.9 ? 0.82 : 1
  const cursor = {
    x: lerp(44, 13, move) + markDX,
    y: lerp(32, 19, move),
    opacity: appear,
    press,
  }
  const file = { opacity: range(t, 5.5, 5.75), y: lerp(2, 0, easeOut(range(t, 5.5, 5.9))) }

  return {
    gridClip: 16 * gridDraw,
    gridOpacity,
    guideOpacity: guideFade,
    c1,
    c2,
    markDX,
    swatches,
    clear,
    cursor,
    file,
    swatchCentres: Array.from({ length: 5 }, (_, i) => ({ x: SWATCH.first + i * SWATCH.gap + SWATCH.size / 2, y: SWATCH.y + SWATCH.size / 2 })),
  }
}

export type Frame = ReturnType<typeof frameAt>
