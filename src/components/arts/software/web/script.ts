import { easeInOut, easeOut, lerp, range } from '../../ease'

/**
 * Scene 1, web. Pure function of time (0..6s): the window splits into a dark code panel and a
 * cream preview, code types line by line (each completion blinking a reload dot and revealing the
 * matching preview element), a card hovers, then the preview scrolls with a parallax layer and
 * the final ship() line lands.
 */
export const DURATION = 6
export const POSTER_T = 3.3

const LINE_T0 = 0.7
const LINE_STEP = 0.4
const LINE_DUR = 0.36
const LINE_COUNT = 5
const SHIP_T = 4.95

const finish = (i: number) => LINE_T0 + i * LINE_STEP + LINE_DUR

export function frameAt(tIn: number) {
  const t = ((tIn % DURATION) + DURATION) % DURATION

  // 0-0.6 the body splits: code slides in from the left, preview from the right
  const split = easeOut(range(t, 0, 0.6))
  const codeX = lerp(-100, 0, split)
  const prevX = lerp(100, 0, split)

  // 0.6-3.6 code types line by line (left-to-right clip reveal)
  const lines = Array.from({ length: LINE_COUNT }, (_, i) => 100 * easeOut(range(t, LINE_T0 + i * LINE_STEP, LINE_T0 + i * LINE_STEP + LINE_DUR)))

  // hot-reload tick: the green dot blinks briefly each time a line completes
  const comps = [...Array.from({ length: LINE_COUNT }, (_, i) => finish(i)), 5.35]
  let reload = 0
  for (const c of comps) {
    if (t >= c && t - c < 0.3) reload = Math.max(reload, 1 - (t - c) / 0.3)
  }

  // preview elements arrive as the matching code lines complete
  const navIn = easeOut(range(t, 1.08, 1.38))
  const headIn = easeOut(range(t, 1.9, 2.35))
  const cards = [0, 1, 2].map((i) => ({
    y: lerp(45, 0, easeOut(range(t, 2.3 + i * 0.1, 2.7 + i * 0.1))),
    o: range(t, 2.3 + i * 0.1, 2.5 + i * 0.1),
  }))

  // 3.6-4.8 cursor hovers a card: it lifts and tilts, "whileHover" line highlights
  const hover = easeOut(range(t, 3.95, 4.2)) * (1 - easeInOut(range(t, 4.6, 4.85)))
  const hoverCard = { y: -0.9 * hover, rot: -2 * hover, scale: 1 + 0.04 * hover, shadow: hover }

  // 4.8-6.0 preview scrolls up ~30%, parallax layer trails, ship() types with a blinking caret
  const scrollK = easeInOut(range(t, 4.9, 5.9))
  const scrollY = -30 * scrollK
  const parallaxY = -3.4 * scrollK
  const ship = 100 * easeOut(range(t, SHIP_T, SHIP_T + 0.4))
  const caret = range(t, SHIP_T, SHIP_T + 0.1) * (Math.sin((t - SHIP_T) * Math.PI * 5) > 0 ? 1 : 0.18)

  const cMove = easeInOut(range(t, 3.55, 4.0))
  const cursor = {
    x: lerp(44, 25, cMove),
    y: lerp(35, 30, cMove),
    opacity: range(t, 3.45, 3.6) * (1 - range(t, 4.7, 4.9)),
  }

  return {
    codeX,
    prevX,
    lines,
    reload,
    nav: { y: lerp(-100, 0, navIn), o: navIn },
    head: { y: lerp(110, 0, headIn), o: headIn },
    cards,
    hoverCard,
    hi: hover,
    scrollY,
    parallaxY,
    ship,
    caret,
    cursor,
  }
}

export type Frame = ReturnType<typeof frameAt>
