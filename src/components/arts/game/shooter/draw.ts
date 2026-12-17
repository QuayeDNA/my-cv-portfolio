import { H, W, blit, rect, type Pen } from './pen'
import { BEAM_T, CHARGE_T, DURATION, NOSE_DX, enemies, frameAt, scoreAt, sparks } from './sim'
import { DART, DART_PAL, FONT, MINI_SHIP, ORB, ORB_PAL, POD, SAUCER, SHIP, SHIP_PAL } from './sprites'

const C = {
  bg: '#0b1030', star1: '#2c3a7a', star2: '#6f84cf', star3: '#f4f1ea',
  planetA: '#1a2670', planetB: '#2a3ca8', planetC: '#4d63d9',
  amber: '#f2c94c', orange: '#e8833a', red: '#d9534f', cyan: '#6fe3ff', white: '#ffffff',
}

// deterministic starfield (3 parallax layers)
function mulberry(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rnd = mulberry(7)
const STARS = [
  { n: 24, v: 8, c: C.star1, s: 1 },
  { n: 16, v: 22, c: C.star2, s: 1 },
  { n: 9, v: 52, c: C.star3, s: 1 },
].map((l) => ({ ...l, pts: Array.from({ length: l.n }, () => [Math.floor(rnd() * W), Math.floor(rnd() * H)] as const) }))

function text(p: Pen, str: string, x: number, y: number, color: string, scale = 1) {
  let cx = x
  for (const ch of str) {
    const g = FONT[ch] ?? FONT[' ']
    g.forEach((row, r) => {
      for (let c = 0; c < 3; c++) if (row[c] === '1') rect(p, cx + c * scale, y + r * scale, scale, scale, color)
    })
    cx += 4 * scale
  }
}

function planet(p: Pen, t: number) {
  const cx = 128 - 2.5 * t
  const cy = 64
  const r = 26
  for (let dy = -r; dy <= r; dy++) {
    const half = Math.floor(Math.sqrt(r * r - dy * dy))
    rect(p, cx - half, cy + dy, half * 2 + 1, 1, (dy + r) % 11 < 2 ? '#1e2c80' : C.planetA)
    const k = Math.floor(half * 0.45)
    rect(p, cx - half, cy + dy, k, 1, C.planetB)
    if (dy % 2 === 0) rect(p, cx - half + k, cy + dy, 2, 1, C.planetB)
    if (half > 6 && dy < -r * 0.3) rect(p, cx - half, cy + dy, Math.floor(k * 0.4), 1, C.planetC)
  }
}

function boom(p: Pen, cx: number, cy: number, age: number) {
  if (age < 0 || age > 0.34) return
  if (age < 0.09) {
    rect(p, cx - 2, cy - 2, 5, 5, C.white)
    rect(p, cx - 1, cy - 3, 3, 7, C.amber)
    rect(p, cx - 3, cy - 1, 7, 3, C.amber)
  } else if (age < 0.2) {
    for (let a = 0; a < 8; a++) rect(p, cx + Math.round(5 * Math.cos((a * Math.PI) / 4)) - 1, cy + Math.round(5 * Math.sin((a * Math.PI) / 4)) - 1, 2, 2, a % 2 ? C.amber : C.orange)
    rect(p, cx - 1, cy - 1, 3, 3, C.orange)
  } else {
    for (let a = 0; a < 8; a++) {
      const d = a % 2 ? 9 : 6
      rect(p, cx + Math.round(d * Math.cos((a * Math.PI) / 4 + 0.4)), cy + Math.round(d * Math.sin((a * Math.PI) / 4 + 0.4)), 1, 1, a % 2 ? C.red : '#7a2a2a')
    }
  }
}

function disc(p: Pen, cx: number, cy: number, r: number, color: string) {
  for (let dy = -r; dy <= r; dy++) {
    const half = Math.floor(Math.sqrt(r * r - dy * dy + 0.5))
    rect(p, cx - half, cy + dy, half * 2 + 1, 1, color)
  }
}

export const POSTER_T = 5.12 // a good still frame: the beam mid-fire

export function drawShooter(p: Pen, tIn: number) {
  const t = ((tIn % DURATION) + DURATION) % DURATION
  const f = frameAt(t)

  rect(p, 0, 0, W, H, C.bg)
  for (const layer of STARS) for (const [x0, y0] of layer.pts) rect(p, (((x0 - layer.v * t) % W) + W) % W, y0, layer.s, layer.s, layer.c)
  planet(p, t)

  // enemies, pod
  for (const e of enemies) {
    if (t < e.t0 || t >= e.dieAt) continue
    const [ex, ey] = e.pos(t - e.t0)
    if (ex > W + 8 || ex < -12) continue
    const x = ex - e.w / 2
    const y = ey - e.h / 2
    if (e.kind === 'dart') blit(p, DART, DART_PAL, x, y)
    else {
      const blink = Math.floor(t * 4) % 2 ? C.amber : C.cyan
      const pal = e.kind === 'armored'
        ? { r: '#8fa0d8', k: '#4a5aa8', o: '#e9eefc', a: Math.floor(t * 4) % 2 ? C.red : '#e9eefc' }
        : { r: C.red, k: '#7a2a2a', o: C.orange, a: blink }
      blit(p, SAUCER, pal, x, y)
    }
  }
  if (f.pod) blit(p, POD, { o: Math.floor(t * 6) % 2 ? C.orange : C.amber, y: C.amber, W: C.white }, f.pod[0] - 3, f.pod[1] - 3)

  // pellets
  for (const [x, y] of f.pellets) {
    rect(p, x - 3, y, 2, 1, C.orange)
    rect(p, x - 1, y, 3, 1, C.amber)
  }

  // ship, flame, option orb
  const sx = f.shipX
  const sy = f.shipY
  const fl = Math.floor(t * 18) % 2
  rect(p, sx - 3 - fl, sy - 1, 3 + fl, 3, C.orange)
  rect(p, sx - 2, sy, 2 + fl, 1, C.amber)
  blit(p, SHIP, SHIP_PAL, sx, sy - 4)
  if (f.orbY !== null) blit(p, ORB, ORB_PAL, sx + 5, f.orbY - 2)

  // charge ball -> beam
  const nx = sx + NOSE_DX
  if (t >= CHARGE_T && t < BEAM_T) {
    const pr = (t - CHARGE_T) / (BEAM_T - CHARGE_T)
    const r = 1 + Math.floor(pr * 5)
    disc(p, nx + 2, sy, r, Math.floor(t * 16) % 2 ? C.cyan : C.white)
    for (let k = 0; k < 4; k++) {
      const a = t * 14 + (k * Math.PI) / 2
      const d = 11 * (1 - pr) + 4
      rect(p, nx + 2 + Math.cos(a) * d, sy + Math.sin(a) * d, 1, 1, C.white)
    }
  }
  if (t >= BEAM_T && t < BEAM_T + 0.5) {
    const age = t - BEAM_T
    const h = age < 0.1 ? 3 + age * 70 : age < 0.35 ? 10 : Math.max(1, 10 * (1 - (age - 0.35) / 0.15))
    const hh = Math.round(h)
    rect(p, nx, sy - hh / 2, W - nx, hh, C.cyan)
    rect(p, nx, sy - Math.max(1, hh - 4) / 2, W - nx, Math.max(1, hh - 4), C.white)
    if (Math.floor(t * 30) % 2) rect(p, nx, sy - hh / 2 - 1, W - nx, 1, C.cyan)
    disc(p, nx + 1, sy, 4, C.white)
  }

  // explosions and pellet sparks
  for (const e of enemies) if (e.dieAt <= t) boom(p, e.dieX, e.dieY, t - e.dieAt)
  for (const s of sparks) if (t >= s.t && t - s.t < 0.1) rect(p, s.x, s.y - 1, 2, 3, C.white)

  // HUD
  text(p, 'SCORE', 4, 3, C.amber)
  text(p, String(scoreAt(t)).padStart(6, '0'), 28, 3, C.white)
  for (let i = 0; i < 3; i++) blit(p, MINI_SHIP, SHIP_PAL, 136 + i * 8, 3)
  if (t > 5.5 && Math.floor(t * 8) % 2 === 0) {
    text(p, 'WAVE CLEAR', 41, 41, '#7a4a0a', 2)
    text(p, 'WAVE CLEAR', 40, 40, C.amber, 2)
  }
}