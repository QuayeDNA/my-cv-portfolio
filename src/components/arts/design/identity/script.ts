import { backOut, clamp01, easeInOut, easeOut, lerp, range } from '../../ease'

/**
 * Scene 1, brand identity. Pure function of time (0..6s) on a 56x40 artboard:
 * construction grid + guide circles, the mark drawn by a pen sweep, swatches, wordmark,
 * clear-space bracket, then a cursor nudge and a file tag.
 */
export const DURATION = 6
export const POSTER_T = 4.5

const MARK = { x: 8, y: 10, w: 12, h: 12, cx: 14, cy: 16 }
const SWATCH = { y: 25.5, size: 2.6, gap: 3.6, first: 24 }

export function frameAt(tIn: number) {
  const t = ((tIn % DURATION) + DURATION) % DURATION

  // 0.0-1.0 construction grid and two guide circles draw in
  const gridDraw = easeOut(range(t, 0, 0.9))
  const c1 = 100 * (1 - easeOut(range(t, 0.15, 1.0)))
  const c2 = 100 * (1 - easeOut(range(t, 0.25, 1.05)))
  const guideFade = lerp(1, 0.15, range(t, 2.6, 3.2))
  const gridOpacity = range(t, 0, 0.45) * guideFade

  // 1.0-2.6 pen / clip sweep draws the mark; the pen collapses into a blue square
  const p = easeInOut(range(t, 1.0, 2.2))
  const collapse = range(t, 2.2, 2.5)
  const penX = MARK.x + MARK.w * p
  const penY1 = lerp(9, 16, collapse)
  const penY2 = lerp(23, 16, collapse)
  const penOpacity = t < 1.0 ? 0 : t < 2.2 ? 1 : 1 - range(t, 2.2, 2.5)
  const penDot = backOut(range(t, 2.3, 2.6))
  const handles = range(t, 1.15, 1.4) * (1 - range(t, 2.3, 2.65))

  // 2.6-3.6 swatches pop in with a stagger
  const swatches = Array.from({ length: 5 }, (_, i) => ({
    s: backOut(range(t, 2.6 + i * 0.12, 2.95 + i * 0.12)),
    o: range(t, 2.6, 2.8),
  }))

  // 3.6-5.0 wordmark in, clear-space bracket flashes
  const word = {
    opacity: range(t, 3.6, 3.9),
    y: lerp(3, 0, easeOut(range(t, 3.6, 4.1))),
  }
  const clearPulse = Math.sin(range(t, 4.0, 4.7) * Math.PI * 2)
  const clear = range(t, 4.0, 4.15) * (1 - range(t, 4.55, 4.7)) * (0.55 + 0.45 * Math.abs(clearPulse))

  // 5.0-6.0 cursor drags the mark ~1.4u and releases; file tag appears
  const appear = range(t, 4.85, 5.0)
  const move = easeInOut(range(t, 4.85, 5.35))
  const drag = easeInOut(range(t, 5.45, 5.85))
  const markDX = 1.4 * drag
  const press = t >= 5.35 && t < 5.9 ? 0.82 : 1
  const cursor = {
    x: lerp(44, 15, move) + markDX,
    y: lerp(32, 17, move),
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
    markClip: MARK.w * p,
    clipped: p < 1,
    markDX,
    pen: { x1: penX, x2: penX, y1: penY1, y2: penY2, opacity: clamp01(penOpacity) },
    penDot,
    handles,
    swatches,
    word,
    clear,
    cursor,
    file,
    swatchCentres: Array.from({ length: 5 }, (_, i) => ({ x: SWATCH.first + i * SWATCH.gap + SWATCH.size / 2, y: SWATCH.y + SWATCH.size / 2 })),
  }
}

export type Frame = ReturnType<typeof frameAt>
