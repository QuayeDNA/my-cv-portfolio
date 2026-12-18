/**
 * Scripted attract-mode racer (outrun-style pseudo-3D). Everything is a pure function of time `t` (0..6s).
 *
 * How the road works: a screen row is described by u in (0,1] (0 = horizon, 1 = bottom edge). The depth
 * of that row is z = ZS/u, and the road half-width is linear in u, so stripes are just bands whose
 * boundaries sit at world distances n*L. Moving the camera forward (`s`) slides the boundaries
 * toward you. Curves shift the road centre by C * (1-u)^2.
 *
 * Beat sheet: closing on a rival through a right then a left bend, boost, side-by-side, overtake
 * ("OVERTAKE!", 2ND -> 1ST), rival drops away behind.
 */
export const DURATION = 6
export const POSTER_T = 4.85

export const HOR = 40
export const BOT = 90
export const CX = 80
const ZS = 14 // depth at the bottom edge
const L = 7 // stripe length
export const OVERTAKE_T = 4.5
const BANNER_T = 4.7
const U_PLAYER = 0.9
const GAP0 = 63
const RATE = (GAP0 - (ZS / U_PLAYER - ZS)) / OVERTAKE_T

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const smooth = (a: number, b: number, t: number) => {
  const x = clamp01((t - a) / (b - a))
  return x * x * (3 - 2 * x)
}
const backOut = (x: number) => {
  const c = 1.9
  const u = clamp01(x) - 1
  return 1 + (c + 1) * u * u * u + c * u * u
}
const mod = (a: number, p: number) => ((a % p) + p) % p

const speedAt = (t: number) => 22 + 12 * smooth(3.9, 4.6, t)
const curveAt = (t: number) => 0.8 * Math.exp(-(((t - 1.3) / 0.8) ** 2)) - 0.7 * Math.exp(-(((t - 3.6) / 0.7) ** 2))

// integrals of speed (camera distance) and curvature (background drift), tabulated once
const STEP = 1 / 240
const S: number[] = [0]
const CI: number[] = [0]
for (let i = 1; i <= DURATION / STEP + 1; i++) {
  const t = i * STEP
  S.push(S[i - 1] + speedAt(t) * STEP)
  CI.push(CI[i - 1] + curveAt(t) * STEP)
}
const tab = (a: number[], t: number) => {
  const f = t / STEP
  const i = Math.min(a.length - 2, Math.floor(f))
  return a[i] + (a[i + 1] - a[i]) * (f - i)
}

const cxAt = (u: number, C: number) => CX + C * 38 * (1 - u) * (1 - u)
const hwAt = (u: number) => 3 + 71 * u
const yAt = (u: number) => HOR + (BOT - HOR) * u
const f1 = (n: number) => n.toFixed(1)

export const POSTS = 9
const POST_SP = 15
export const REV_SEGMENTS = 10

export type Frame = ReturnType<typeof frameAt>

export function frameAt(tIn: number) {
  const t = ((tIn % DURATION) + DURATION) % DURATION
  const s = tab(S, t)
  const C = curveAt(t)
  const bgX = tab(CI, t) * 46

  // ---- road, rumble strips, grass as alternating perspective bands ----
  const nMin = Math.ceil((s + ZS) / L)
  const nMax = Math.floor((s + ZS / 0.05) / L)
  const us = [1]
  for (let n = nMin; n <= nMax; n++) us.push(ZS / (n * L - s))
  const d = { roadA: '', roadB: '', grassA: '', grassB: '', rumR: '', rumW: '', dash: '' }
  for (let i = 0; i < us.length - 1; i++) {
    const uN = us[i]
    const uF = us[i + 1]
    const p = (nMin + i) % 2
    const yN = yAt(uN) + 0.4
    const yF = yAt(uF)
    const cN = cxAt(uN, C)
    const cF = cxAt(uF, C)
    const hN = hwAt(uN)
    const hF = hwAt(uF)
    const quad = (xa: number, xb: number, xc: number, xd: number) => `M${f1(xa)} ${f1(yF)}L${f1(xb)} ${f1(yF)}L${f1(xc)} ${f1(yN)}L${f1(xd)} ${f1(yN)}Z`
    d[p ? 'roadB' : 'roadA'] += quad(cF - hF, cF + hF, cN + hN, cN - hN)
    d[p ? 'grassB' : 'grassA'] += quad(-20, 180, 180, -20)
    d[p ? 'rumR' : 'rumW'] += quad(cF - hF * 1.12, cF - hF, cN - hN, cN - hN * 1.12) + quad(cF + hF, cF + hF * 1.12, cN + hN * 1.12, cN + hN)
    if (!p) d.dash += quad(cF - hF * 0.025, cF + hF * 0.025, cN + hN * 0.025, cN - hN * 0.025)
  }
  const roadBase = `M${f1(cxAt(0.02, C) - hwAt(0.02))} ${f1(yAt(0.02))}L${f1(cxAt(0.02, C) + hwAt(0.02))} ${f1(yAt(0.02))}L${f1(CX + hwAt(1))} ${BOT}L${f1(CX - hwAt(1))} ${BOT}Z`

  // ---- roadside lamp posts ----
  const posts = Array.from({ length: POSTS }, (_, k) => {
    const zr = ZS + mod(k * POST_SP - s - ZS, POSTS * POST_SP)
    const u = ZS / zr
    const side = k % 2 ? 1 : -1
    return { transform: `translate(${f1(cxAt(u, C) + side * hwAt(u) * 1.32)} ${f1(yAt(u))}) scale(${u.toFixed(3)})`, opacity: u < 0.09 ? 0 : 1 }
  })

  // ---- rival: closes in, runs alongside at OVERTAKE_T, then drops away behind ----
  const gap = GAP0 - RATE * t
  const zr = ZS + gap
  const uR = zr > 0 ? ZS / zr : 9
  const rivalOn = uR < 1.7
  const rival = rivalOn
    ? { transform: `translate(${f1(cxAt(uR, C) + 0.42 * hwAt(uR))} ${f1(yAt(uR))}) scale(${(uR * 1.15).toFixed(3)})`, opacity: 1 }
    : { transform: 'translate(0 200) scale(0)', opacity: 0 }

  // ---- player: lane weave, lean into bends ----
  const lane = -0.3 - 0.06 * Math.sin(t * 1.5) - 0.08 * smooth(3.8, 4.4, t)
  const px = cxAt(U_PLAYER, C) + lane * hwAt(U_PLAYER) - C * 10
  const player = `translate(${f1(px)} ${f1(yAt(U_PLAYER) + Math.sin(t * 40) * 0.25)}) rotate(${(-C * 6).toFixed(2)}) scale(${(U_PLAYER * 1.15).toFixed(3)})`

  // ---- HUD ----
  const kmh = Math.round(speedAt(t) * 6.4)
  const rev = Array.from({ length: REV_SEGMENTS }, (_, i) => (i < Math.round(((kmh - 120) / 110) * REV_SEGMENTS) ? (i > 6 ? '#d9534f' : '#f2c94c') : 'rgba(255,255,255,0.22)'))
  const lead = t >= OVERTAKE_T
  const posPop = lead ? 1 + 0.5 * Math.max(0, 1 - (t - OVERTAKE_T) / 0.25) : 1
  const whoosh = Math.sin(Math.PI * clamp01((t - 4.1) / 1.1))
  const bannerK = backOut((t - BANNER_T) / 0.25)

  return {
    sky: 0,
    mtnFar: `translate(${-mod(bgX * 0.5, 160)} 0)`,
    mtnNear: `translate(${-mod(bgX, 160)} 0)`,
    sun: `translate(${f1(-(bgX * 0.2) % 40)} 0)`,
    roadBase,
    d,
    posts,
    rival,
    player,
    kmh,
    rev,
    lap: 'LAP 2/3',
    place: lead ? '1ST' : '2ND',
    placeTransform: `translate(154 13) scale(${posPop.toFixed(3)})`,
    whoosh,
    banner: t >= BANNER_T ? { transform: `translate(80 34) scale(${bannerK.toFixed(3)})`, opacity: 1 } : { transform: 'translate(80 34) scale(0)', opacity: 0 },
  }
}