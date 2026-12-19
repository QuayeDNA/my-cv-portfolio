import { backOut, easeInOut, easeOut, lerp, range } from '../../ease'

/**
 * Scene 2, mobile. Pure function of time (0..6s): a phone slides up with a fan of three cards;
 * a touch dot drags the top card right (green "yes" tint) and flicks it off, springs the next card
 * up, then drags it left (red "skip" tint) and flicks it; the last card settles and a bottom sheet
 * slides up with a button that gets tapped (ripple + haptic shake).
 */
export const DURATION = 6
export const POSTER_T = 1.8

export function frameAt(tIn: number) {
  const t = ((tIn % DURATION) + DURATION) % DURATION

  // 0-0.8 phone slides up; the three cards fan in
  const up = easeOut(range(t, 0, 0.75))
  const phoneY = lerp(48, 0, up)
  const phoneO = range(t, 0, 0.22)

  const in0 = easeOut(range(t, 0.2, 0.58))
  const in1 = easeOut(range(t, 0.3, 0.68))
  const in2 = easeOut(range(t, 0.4, 0.8))

  // 0.8-2.4 press + drag card 0 to the right; 2.4-3.0 release past threshold, flick, card 1 springs up
  const press0 = range(t, 0.8, 0.98)
  const drag0 = easeInOut(range(t, 1.0, 2.25))
  const rel0 = range(t, 2.38, 2.95)
  const flick0 = rel0 * rel0 * rel0
  const top1 = backOut(range(t, 2.45, 3.0))

  // 3.0-4.8 same again on card 1, dragged left; card 2 settles
  const press1 = range(t, 3.0, 3.15)
  const drag1 = easeInOut(range(t, 3.18, 3.85))
  const rel1 = range(t, 3.92, 4.45)
  const flick1 = rel1 * rel1 * rel1
  const top2 = backOut(range(t, 4.3, 4.78))

  const arc0 = Math.sin(Math.PI * drag0)
  const arc1 = Math.sin(Math.PI * drag1)

  const cards = [
    {
      x: 10 * drag0 + 22 * flick0,
      y: (1 - in0) * 12 - 1.6 * arc0 - 4 * flick0,
      rot: 14 * drag0 + 10 * flick0,
      scale: lerp(0.86, 1, in0),
      o: in0 * (1 - range(t, 2.55, 2.95)),
    },
    {
      x: -9.5 * drag1 - 22 * flick1,
      y: (1 - top1) * 2.2 + (1 - in1) * 10 - 1.4 * arc1 - 3 * flick1,
      rot: -(1 - top1) * 4 - 14 * drag1 - 8 * flick1,
      scale: lerp(0.86, 1, in1) * ((1 - top1) * 0.94 + top1 * 1) * (1 - 0.12 * flick1),
      o: in1 * (1 - range(t, 4.1, 4.45)),
    },
    {
      x: 0,
      y: (1 - top2) * 4.4 + (1 - in2) * 10,
      rot: (1 - top2) * 3.5,
      scale: lerp(0.86, 1, in2) * ((1 - top2) * 0.88 + top2 * 1),
      o: in2,
    },
  ]

  const tints = {
    yes: drag0 * (1 - range(t, 2.4, 2.72)),
    no: drag1 * (1 - range(t, 3.94, 4.22)),
  }

  // 4.8-6.0 bottom sheet slides up, button tapped with a ripple and a small haptic shake
  const sheetIn = easeOut(range(t, 4.8, 5.35))
  const sheet = { y: lerp(14.2, 0, sheetIn), o: range(t, 4.8, 5.12) }
  const tap = range(t, 5.3, 5.42) * (1 - range(t, 5.5, 5.72))
  const btn = 1 - 0.08 * tap
  const rip = range(t, 5.34, 5.85)
  const ripple = { scale: 0.2 + 3.4 * easeOut(rip), o: rip > 0 ? 0.6 * (1 - rip) : 0 }
  const shock = range(t, 5.42, 5.72)
  const shake = shock > 0 && shock < 1 ? 0.5 * Math.sin(shock * Math.PI * 6) * (1 - shock) : 0

  // touch dot: follows whichever card is being dragged, then lands on the sheet button
  let touch = { x: 0, y: 0, o: 0, scale: 1 }
  if (t < 3.0) {
    touch = {
      x: 10 + cards[0].x * 0.85,
      y: 15.5 + cards[0].y * 0.85,
      o: range(t, 0.8, 0.95) * (1 - range(t, 2.85, 2.98)),
      scale: 1 + 0.25 * press0 * (1 - rel0),
    }
  } else if (t < 4.6) {
    touch = {
      x: 10 + cards[1].x * 0.85,
      y: 15.5 + cards[1].y * 0.85,
      o: range(t, 3.0, 3.15) * (1 - range(t, 4.45, 4.58)),
      scale: 1 + 0.25 * press1 * (1 - range(t, 3.92, 4.1)),
    }
  } else {
    touch = {
      x: 10,
      y: 36.6,
      o: range(t, 5.1, 5.25) * (1 - range(t, 5.75, 5.9)),
      scale: 1 + 0.35 * tap,
    }
  }

  const anno = {
    swipe: range(t, 0.9, 1.1) * (1 - range(t, 2.5, 2.7)),
    tap: range(t, 4.9, 5.1) * (1 - range(t, 5.7, 5.9)),
  }

  return {
    phone: { y: phoneY, o: phoneO, x: shake },
    cards,
    tints,
    touch,
    sheet,
    btn,
    ripple,
    anno,
  }
}

export type Frame = ReturnType<typeof frameAt>
