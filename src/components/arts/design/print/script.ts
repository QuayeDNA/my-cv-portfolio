import { easeInOut, easeOut, lerp, range } from '../../ease'

/**
 * Scene 3, print & layout. Pure function of time on a 29x40 A4 portrait artboard:
 * grids, blocks assembling, type annotations, a colour band + footer, then crop marks and export.
 */
export const DURATION = 6
export const POSTER_T = 4.6

const BLOCK_START = [0.8, 1.05, 1.3, 1.55, 1.8]

export function frameAt(tIn: number) {
  const t = ((tIn % DURATION) + DURATION) % DURATION

  // 0-0.8 grid fades in; 3.6-4.2 it toggles off
  const gridOpacity = range(t, 0, 0.4) * (1 - easeInOut(range(t, 3.6, 4.2)))

  // 0.8-2.4 blocks assemble with a stagger
  const blocks = BLOCK_START.map((start) => {
    const p = easeOut(range(t, start, start + 0.5))
    return { o: p, y: lerp(1.6, 0, p) }
  })

  // 3.6-4.2 colour band slides in, quote rides on it
  const bandW = 24 * easeInOut(range(t, 3.6, 4.2))
  const quote = { o: range(t, 3.85, 4.1) }

  // 2.4-3.6 type-scale annotations
  const anno = { o: range(t, 2.4, 2.7) }

  // 3.6-4.4 footer types in
  const footerW = 24 * easeInOut(range(t, 3.6, 4.4))

  // 4.8-5.4 crop/bleed marks
  const crop = { o: range(t, 4.8, 5.2) }

  // 5.0-6.0 cursor taps Export PDF; chip presses, check appears
  const press = t >= 5.4 && t < 5.7 ? 0.94 : 1
  const check = { o: range(t, 5.6, 5.8) }
  const cursor = {
    x: lerp(24, 21, easeOut(range(t, 5.0, 5.4))),
    y: lerp(32, 36.4, easeOut(range(t, 5.0, 5.4))),
    opacity: range(t, 5.0, 5.15) * (1 - range(t, 5.85, 6.0)),
    press: t >= 5.4 && t < 5.75 ? 0.85 : 1,
  }

  return { gridOpacity, blocks, bandW, quote, anno, footerW, crop, chip: { scale: press }, check, cursor }
}

export type Frame = ReturnType<typeof frameAt>
