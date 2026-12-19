import { backOut, easeInOut, easeOut, lerp, range } from '../../ease'

/**
 * Scene 2, social. Pure function of time on a 40x40 artboard: a post builds (colour block,
 * abstract cut-out photo, halftone, masked headline, badge), then duplicates into a story and a
 * banner with size labels.
 */
export const DURATION = 6
export const POSTER_T = 5.7

const MAIN = { x: 4, y: 4, w: 32, h: 32, cx: 20, cy: 20 }
const MAIN_END = { x: 13, y: 11, w: 14, h: 14, cx: 20, cy: 18 }
const SCALE_END = MAIN_END.w / MAIN.w

export function frameAt(tIn: number) {
  const t = ((tIn % DURATION) + DURATION) % DURATION

  // 0-0.8 colour block wipes in
  const bgW = MAIN.w * easeInOut(range(t, 0, 0.8))

  // 0.8-2.0 abstract photo drops in with a sticker tilt; halftone fades behind
  const drop = backOut(range(t, 0.8, 1.8))
  const photo = {
    y: lerp(-22, 0, drop),
    rot: lerp(-18, -5, drop),
    scale: lerp(0.8, 1, drop),
    opacity: range(t, 0.8, 1.0),
  }
  const dots = range(t, 0.9, 1.8) * 0.55

  // 2.0-3.2 headline lines slide up through masks, badge pops
  const lines = [0, 1].map((i) => ({
    dy: lerp(6.5, 0, easeOut(range(t, 2.0 + i * 0.18, 2.6 + i * 0.18))),
    opacity: range(t, 2.0 + i * 0.18, 2.2 + i * 0.18),
  }))
  const badge = { scale: backOut(range(t, 2.6, 3.0)), opacity: range(t, 2.6, 2.75) }

  // 3.2-3.8 selection handles flash, cursor adds a drop shadow
  const blink = 0.4 + 0.6 * Math.abs(Math.sin(range(t, 3.2, 3.8) * Math.PI * 3))
  const sel = range(t, 3.2, 3.3) * blink * (1 - range(t, 3.75, 3.9))
  const shadow = { opacity: range(t, 3.3, 3.6) * 0.4, rx: lerp(5, 9, range(t, 3.3, 3.6)) }

  // 3.8-5.4 duplicate to story + banner; main resizes to the square post
  const e = easeInOut(range(t, 3.8, 5.0))
  const main = {
    tx: lerp(0, MAIN_END.cx - SCALE_END * MAIN.cx, e),
    ty: lerp(0, MAIN_END.cy - SCALE_END * MAIN.cy, e),
    s: lerp(1, SCALE_END, e),
  }
  const e2 = easeInOut(range(t, 3.8, 4.8))
  const e3 = easeInOut(range(t, 3.8, 4.9))
  const story = { dx: lerp(13.5, 0, e2), dy: lerp(2, 0, e2), opacity: range(t, 3.8, 4.4) }
  const banner = { dx: lerp(-12.5, 0, e3), dy: lerp(3.5, 0, e3), opacity: range(t, 3.8, 4.4) }

  // 5.4-6.0 size labels fade in
  const labels = [0, 1, 2].map((i) => ({ opacity: range(t, 5.4 + i * 0.08, 5.65 + i * 0.08) }))

  // cursor: adds shadow, then drags the resize handle outward
  const move1 = range(t, 3.0, 3.15)
  const move2 = easeInOut(range(t, 3.1, 3.7))
  const drag = easeInOut(range(t, 3.7, 4.4))
  const away = easeInOut(range(t, 4.6, 5.2))
  const cursor = {
    x: t < 3.7 ? lerp(30, 36, move2) : t < 4.4 ? lerp(36, 39, drag) : lerp(39, 33, away),
    y: t < 3.7 ? lerp(31, 36, move2) : t < 4.4 ? lerp(36, 39, drag) : lerp(39, 33, away),
    opacity: move1 * (1 - range(t, 5.2, 5.4)),
    press: t >= 3.7 && t < 4.4 ? 0.84 : 1,
  }

  return { bgW, photo, dots, lines, badge, sel, shadow, main, story, banner, labels, cursor }
}

export type Frame = ReturnType<typeof frameAt>
