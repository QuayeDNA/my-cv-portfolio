import { backOut, easeOut, lerp, range } from '../../ease'

/**
 * Scene 3, desktop tool. Pure function of time (0..6s): an empty drop zone pulses; two file
 * chips fly in along arcs and settle; a progress bar fills in three staged steps with counters;
 * six table rows stamp in (one flagged) and the total sums; Export presses, a "Report ready"
 * badge pops and the output chips appear.
 */
export const DURATION = 6
export const POSTER_T = 5.9

export const TOTAL_ROWS = 6
export const TOTAL_VALUE = 15280
export const ROW_START = 3.9
export const ROW_STEP = 0.19

export function frameAt(tIn: number) {
  const t = ((tIn % DURATION) + DURATION) % DURATION

  // 0-0.6 empty state: dashed drop zone pulses
  const landed = t >= 1.42
  const pulse = landed ? 0 : 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * 1.6)
  const textO = 1 - range(t, 0.75, 1.25)

  // 0.6-2.0 two chips fly in along arcs, drop and bounce settle
  const chip = (start: number, fromX: number, fromY: number, rot0: number) => {
    const p = easeOut(range(t, start, start + 0.62))
    const q = range(t, start + 0.58, start + 1.02)
    const bounce = q > 0 && q < 1 ? Math.sin(q * Math.PI * 3) * 1.3 * (1 - q) : 0
    const wob = q > 0 && q < 1 ? Math.sin(q * Math.PI * 2) * 4 * (1 - q) : 0
    return {
      dx: lerp(fromX, 0, p),
      dy: lerp(fromY, 0, p) - 3.5 * Math.sin(Math.PI * p) + bounce,
      rot: lerp(rot0, 0, p) + wob,
      o: range(t, start, start + 0.12),
    }
  }
  const chips = [chip(0.6, -24, -16, -14), chip(0.78, 22, -18, 12)]

  // 2.0-3.8 progress fills in three stepped stages; matched/unmatched counters tick up
  const p1 = easeOut(range(t, 2.0, 2.6))
  const p2 = easeOut(range(t, 2.6, 3.2))
  const p3 = easeOut(range(t, 3.2, 3.8))
  const w = ((p1 + p2 + p3) / 3) * 100
  const stage = t < 2.6 ? 0 : t < 3.2 ? 1 : 2
  const st = [0, 1, 2].map((i) => (i < stage ? 0.65 : i === stage ? 1 : 0.32))
  const ok = Math.round(5 * easeOut(range(t, 2.65, 3.35)))
  const bad = Math.round(1 * range(t, 3.35, 3.62))

  // 3.8-5.2 rows stamp in one by one; the total row sums
  const rows = Array.from({ length: TOTAL_ROWS }, (_, i) => {
    const s0 = ROW_START + i * ROW_STEP
    const p = range(t, s0, s0 + 0.2)
    return {
      o: range(t, s0, s0 + 0.1),
      y: -1.4 * (1 - backOut(p)),
      s: 1 + 0.18 * (1 - backOut(p)),
    }
  })
  const totalO = range(t, 4.98, 5.12)
  const totalN = Math.round(TOTAL_VALUE * easeOut(range(t, 5.0, 5.35)))

  // 5.2-6.0 Export depresses, "Report ready" badge pops, .xlsx/.pdf chips appear
  const exTap = range(t, 5.18, 5.32) * (1 - range(t, 5.4, 5.62))
  const exp = { s: 1 - 0.08 * exTap, y: 0.25 * exTap }
  const badgeP = backOut(range(t, 5.3, 5.72))
  const badge = { s: 0.6 + 0.4 * badgeP, o: range(t, 5.3, 5.45) }
  const outs = [5.4, 5.52].map((a) => ({
    s: 0.7 + 0.3 * backOut(range(t, a, a + 0.34)),
    o: range(t, a, a + 0.12),
  }))

  return {
    drop: { pulse, landed, textO },
    chips,
    prog: { w, stage, st },
    ok,
    bad,
    rows,
    totalO,
    totalN,
    exp,
    badge,
    outs,
  }
}

export type Frame = ReturnType<typeof frameAt>
