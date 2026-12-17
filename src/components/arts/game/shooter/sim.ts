import { W } from './pen'

/**
 * Scripted attract-mode demo. The whole 6 seconds is simulated ONCE at load with a tiny autopilot,
 * then draw.ts just looks frames up by time. So it loops identically, can be paused or seeked,
 * and a reduced-motion user can be shown any single frame.
 */
export const DURATION = 6
export const FPS = 60
export const SHIP_X = 24
export const NOSE_DX = 16
export const BEAM_T = 5.0
export const CHARGE_T = 3.9
const HOLD_LANE_T = 3.7
const LANE_Y = 44
const PELLET_V = 150

type Kind = 'saucer' | 'dart' | 'armored'
export type Enemy = {
  kind: Kind
  t0: number
  w: number
  h: number
  pos: (tau: number) => [number, number]
  dieAt: number
  dieX: number
  dieY: number
  /** drops the power-up pod when shot */
  drops?: boolean
}
export type Frame = {
  shipX: number
  shipY: number
  orbY: number | null
  pellets: [number, number][]
  pod: [number, number] | null
}
export type Spark = { t: number; x: number; y: number }

const tri = (p: number) => 4 * Math.abs((((p % 1) + 1) % 1) - 0.5) - 1 // triangle wave, -1..1
const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3)

function mk(kind: Kind, t0: number, w: number, h: number, pos: Enemy['pos']): Enemy {
  return { kind, t0, w, h, pos, dieAt: Infinity, dieX: 0, dieY: 0 }
}

export const enemies: Enemy[] = []
// wave 1: five saucers in a sine snake
for (let i = 0; i < 5; i++) enemies.push(mk('saucer', 0.8 + 0.28 * i, 11, 7, (tau) => [168 - tau * 58, 45 + 17 * Math.sin(tau * 3.2)]))
// wave 2: three darts zig-zagging in different lanes (the middle one drops the power-up)
for (let i = 0; i < 3; i++) {
  const base = [28, 45, 62][i]
  const dart = mk('dart', 2.0 + 0.3 * i, 9, 7, (tau) => [168 - tau * 84, base + 10 * tri(tau + 0.25 * i)])
  dart.drops = i === 1
  enemies.push(dart)
}
// wave 3: four armored pods in one lane. Pellets just spark off them, only the charged beam clears them.
for (let i = 0; i < 4; i++) enemies.push(mk('armored', 3.6, 11, 7, (tau) => [170 + 12 * i - tau * 44, LANE_Y]))

export const frames: Frame[] = []
export const sparks: Spark[] = []
export const scoreEvents: { t: number; pts: number }[] = []
export const podCollectT = { t: Infinity }

;(function simulate() {
  const dt = 1 / FPS
  let y = 45
  let vy = 0
  let orbY = 45
  let nextFire = 0.7
  let pellets: { x: number; y: number }[] = []
  let pod: { x: number; y0: number; born: number } | null = null
  let collected = false

  for (let step = 0; step < DURATION * FPS; step++) {
    const t = step * dt
    const shipX = t < 0.7 ? -20 + 44 * easeOut(t / 0.7) : SHIP_X
    const noseX = shipX + NOSE_DX

    // autopilot target
    let target = 45 + 6 * Math.sin(t * 2)
    if (t >= HOLD_LANE_T) target = LANE_Y
    else if (pod && !collected) target = pod.y0
    else {
      let best: Enemy | null = null
      let bestX = Infinity
      for (const e of enemies) {
        if (e.kind === 'armored' || t < e.t0 || t >= e.dieAt) continue
        const [ex] = e.pos(t - e.t0)
        if (ex > noseX + 4 && ex < 165 && ex < bestX) {
          best = e
          bestX = ex
        }
      }
      if (best) target = best.pos(t - best.t0 + (bestX - noseX) / 200)[1]
    }
    vy += (70 * (target - y) - 16 * vy) * dt
    vy = Math.max(-110, Math.min(110, vy))
    y = Math.max(9, Math.min(81, y + vy * dt))
    if (collected) orbY += (y - 10 - orbY) * 0.15

    // pod
    let podPos: [number, number] | null = null
    if (pod) {
      const px = pod.x - 90 * (t - pod.born)
      const py = pod.y0 + 3 * Math.sin((t - pod.born) * 5)
      if (!collected && Math.abs(px - (shipX + 8)) < 10 && Math.abs(py - y) < 9) {
        collected = true
        podCollectT.t = t
        scoreEvents.push({ t, pts: 500 })
        orbY = y - 10
      }
      podPos = collected ? null : [px, py]
    }

    // fire (hold fire while charging)
    if (t >= nextFire && t < CHARGE_T) {
      nextFire += 0.2
      pellets.push({ x: noseX - 2, y })
      if (collected) pellets.push({ x: shipX + 6, y: orbY })
    }

    // move pellets and test hits
    const live: { x: number; y: number }[] = []
    for (const p of pellets) {
      p.x += PELLET_V * dt
      let used = false
      for (const e of enemies) {
        if (t < e.t0 || t >= e.dieAt) continue
        const [ex, ey] = e.pos(t - e.t0)
        if (ex > W + 4 || Math.abs(p.x - ex) > e.w / 2 + 1 || Math.abs(p.y - ey) > e.h / 2 + 1) continue
        used = true
        if (e.kind === 'armored') sparks.push({ t, x: p.x, y: p.y })
        else {
          e.dieAt = t
          e.dieX = ex
          e.dieY = ey
          scoreEvents.push({ t, pts: 100 })
          if (e.drops && !pod) pod = { x: ex, y0: ey, born: t }
        }
        break
      }
      if (!used && p.x < W + 4) live.push(p)
    }
    pellets = live

    // the charged beam clears every armored pod in the lane, nearest first
    if (Math.abs(t - BEAM_T) < dt / 2) {
      for (const e of enemies) {
        if (e.kind !== 'armored' || t < e.t0) continue
        const [ex] = e.pos(t - e.t0)
        const when = BEAM_T + Math.max(0, ex - noseX) / 260
        const [x2, y2] = e.pos(when - e.t0)
        e.dieAt = when
        e.dieX = x2
        e.dieY = y2
        scoreEvents.push({ t: when, pts: 100 })
      }
    }

    frames.push({
      shipX,
      shipY: y,
      orbY: collected ? orbY : null,
      pellets: pellets.map((p) => [p.x, p.y] as [number, number]),
      pod: podPos,
    })
  }
})()

export const scoreAt = (t: number) => scoreEvents.reduce((s, e) => (e.t <= t ? s + e.pts : s), 0)
export const frameAt = (t: number) => frames[Math.min(frames.length - 1, Math.max(0, Math.floor(t * FPS)))]