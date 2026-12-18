/**
 * Scripted attract-mode platformer. Everything is a pure function of time `t` (0..6s):
 * the hero runs in place while the world scrolls past, so the loop is identical every time
 * and any single frame (the reduced-motion poster) can be shown.
 *
 * Beat sheet: hop and grab 3 coins, jump a pit (3 more), run through 3 ground coins,
 * stomp a blob (squash + puff), hit the checkpoint flag, "CHECKPOINT!".
 */
export const DURATION = 6
export const V = 56 // world scroll speed, units per second (the screen is 160 x 90 units)
export const HERO_X = 42
export const GROUND = 72
export const POSTER_T = 2.9 // hero mid-pit-jump with coins

export const PIT = { from: 190, to: 214 }
export const STOMP_T = 4.69
export const FLAG_T = 5.5
export const BANNER_T = 5.62

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3)
const backOut = (x: number) => {
  const c = 1.9
  const u = clamp01(x) - 1
  return 1 + (c + 1) * u * u * u + c * u * u
}

type Jump = { ts: number; D: number; h: number; y0: number; end: number }
const jump = (ts: number, D: number, h: number, y0 = 0, end = ts + D): Jump => ({ ts, D, h, y0, end })
const JUMPS = [
  jump(1.1, 0.7, 13),
  jump(2.4, 0.9, 24),
  jump(3.95, 0.8, 22, 0, STOMP_T), // cut short: lands ON the blob
  jump(STOMP_T, 0.55, 10, 6), // the rebound
  jump(5.55, 0.45, 10), // little celebration
]

export function heroHeight(t: number) {
  for (const j of JUMPS) {
    if (t >= j.ts && t < j.end) {
      const u = (t - j.ts) / j.D
      return j.y0 * (1 - u) + j.h * 4 * u * (1 - u)
    }
  }
  return 0
}

export function heroPose(t: number) {
  const h = heroHeight(t)
  let sx = 1
  let sy = 1
  for (const j of JUMPS) {
    if (t >= j.ts && t < j.ts + 0.1) {
      const s = 1 - (t - j.ts) / 0.1 // takeoff stretch
      sy = 1 + 0.22 * s
      sx = 1 - 0.14 * s
    } else if (j.end !== STOMP_T && t >= j.end && t < j.end + 0.14) {
      const s = 1 - (t - j.end) / 0.14 // landing squash
      sy = 1 - 0.26 * s
      sx = 1 + 0.24 * s
    }
  }
  const air = h > 0.01
  if (!air && sy === 1) sy = 1 + 0.04 * Math.sin(t * 20)
  return { x: t < 0.5 ? -14 + (HERO_X + 14) * easeOut(t / 0.5) : HERO_X, y: GROUND - h, sx, sy, air }
}

export const COINS = [1.3, 1.45, 1.6, 2.7, 2.85, 3.0, 3.45, 3.58, 3.71].map((tc) => ({
  tc,
  x: HERO_X + V * tc,
  y: GROUND - 6 - heroHeight(tc),
}))
export const BLOB_X = HERO_X + V * STOMP_T
export const FLAG_X = HERO_X + V * FLAG_T

const mod = (a: number, p: number) => ((a % p) + p) % p

export type Frame = ReturnType<typeof frameAt>

export function frameAt(tIn: number) {
  const t = ((tIn % DURATION) + DURATION) % DURATION
  const X = V * t
  const hero = heroPose(t)
  const feet = Math.sin(t * 18) * 1.6

  // coins: spin until collected, then pop and fade
  const coins = COINS.map((c, i) => {
    const age = t - c.tc
    if (age < 0) return { transform: `translate(${c.x} ${c.y}) scale(${Math.abs(Math.cos(t * 8 + i)).toFixed(3)} 1)`, opacity: 1 }
    if (age > 0.3) return { transform: `translate(${c.x} ${c.y}) scale(0)`, opacity: 0 }
    const k = 1 + (age / 0.3) * 1.2
    return { transform: `translate(${c.x} ${c.y - age * 14}) scale(${k.toFixed(3)})`, opacity: 1 - age / 0.3 }
  })
  const coinCount = COINS.filter((c) => c.tc <= t).length
  const sincePick = Math.min(...COINS.map((c) => (t >= c.tc ? t - c.tc : 9)))
  const pop = sincePick < 0.2 ? 1 + 0.35 * (1 - sincePick / 0.2) : 1

  // blob + puff
  const dtB = t - STOMP_T
  const blob =
    dtB < 0
      ? { transform: `translate(${BLOB_X} ${GROUND}) scale(${(1 - 0.04 * Math.sin(t * 9)).toFixed(3)} ${(1 + 0.08 * Math.sin(t * 9)).toFixed(3)})`, opacity: 1 }
      : dtB < 0.22
        ? { transform: `translate(${BLOB_X} ${GROUND}) scale(1.5 0.25)`, opacity: 1 }
        : { transform: `translate(${BLOB_X} ${GROUND}) scale(0)`, opacity: 0 }
  const puff = Array.from({ length: 4 }, (_, i) => {
    if (dtB < 0 || dtB > 0.4) return { cx: 0, cy: 0, r: 0, opacity: 0 }
    const a = Math.PI + (i * Math.PI) / 3
    return { cx: BLOB_X + Math.cos(a) * dtB * 40, cy: GROUND - 3 + Math.sin(a) * dtB * 26, r: 1.4 + dtB * 6, opacity: 1 - dtB / 0.4 }
  })

  // flag raise + sparkle burst
  const raise = clamp01((t - FLAG_T) / 0.35)
  const burst = Array.from({ length: 6 }, (_, i) => {
    const d = t - FLAG_T
    if (d < 0 || d > 0.5) return { cx: 0, cy: 0, opacity: 0 }
    const a = (i * Math.PI) / 3
    return { cx: FLAG_X + 1 + Math.cos(a) * d * 40, cy: GROUND - 28 + Math.sin(a) * d * 40, opacity: 1 - d / 0.5 }
  })
  const bannerK = backOut((t - BANNER_T) / 0.25)
  const flagLift = (1 - raise) * 17
  const flagWave = Math.sin(t * 10) * 4 * raise
  const flagAnchor = FLAG_X + 0.75

  return {
    far: `translate(${-mod(0.12 * X, 160)} 0)`,
    mid: `translate(${-mod(0.3 * X, 120)} 0)`,
    trees: `translate(${-mod(0.55 * X, 140)} 0)`,
    clouds: `translate(${-mod(0.16 * X + 6 * t, 200)} 0)`,
    sun: `rotate(${t * 12} 128 18)`,
    world: `translate(${-X} 0)`,
    hero: `translate(${hero.x.toFixed(2)} ${hero.y.toFixed(2)}) scale(${hero.sx.toFixed(3)} ${hero.sy.toFixed(3)})`,
    feetL: `translate(${hero.air ? 0 : feet} 0)`,
    feetR: `translate(${hero.air ? 0 : -feet} 0)`,
    coins,
    coinCount,
    counter: `translate(14 10.5) scale(${pop.toFixed(3)})`,
    blob,
    puff,
    flagCloth: `translate(0 ${flagLift.toFixed(2)}) translate(${flagAnchor} 0) skewY(${flagWave.toFixed(2)}) translate(${-flagAnchor} 0)`,
    burst,
    banner: t >= BANNER_T ? { transform: `translate(80 40) scale(${bannerK.toFixed(3)})`, opacity: 1 } : { transform: 'translate(80 40) scale(0)', opacity: 0 },
  }
}