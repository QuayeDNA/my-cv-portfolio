import gsap from 'gsap'
import type { SlabId } from './config'
import { artboardX } from '../arts/design/pan'

/**
 * Moves from the current scene to scene `to`. Call `swap()` (the React state change) at the point where the
 * outgoing scene is fully hidden or the camera has arrived; it is safe to call it first for pan-style transitions.
 */
export type Transition = (root: HTMLElement, swap: () => void, to: number) => gsap.core.Timeline

const GRID: [number, number] = [16, 9]
const STAGGER: gsap.StaggerVars = { amount: 0.35, grid: GRID, from: 'start', axis: 'x' }

/** Game: 16x9 pixel-block wipe (cells live in GameScreen as `.wi-g-wipe i`). */
export const pixelWipe: Transition = (root, swap) => {
  const cells = root.querySelectorAll('.wi-g-wipe i')
  return gsap
    .timeline()
    .to(cells, { scale: 1.06, duration: 0.18, ease: 'power2.in', stagger: STAGGER })
    .add(swap)
    .to(cells, { scale: 0, duration: 0.18, ease: 'power2.out', stagger: STAGGER })
}

/**
 * Design: the camera pans across the strip of artboards. The strip's x is tweened to the target
 * artboard, the viewport dips to 92% scale mid-pan, the ruler ticks slide with the camera and a
 * cursor travels along. The pan itself is the transition, so `swap()` runs immediately.
 */
export const canvasPan: Transition = (root, swap, to) => {
  const strip = root.querySelector<HTMLElement>('.wi-d-strip')
  const view = root.querySelector<HTMLElement>('.wi-d-zoom')
  const ruler = root.querySelector<HTMLElement>('.wi-ruler--x')
  const cursor = root.querySelector<HTMLElement>('.wi-d-pancursor')
  const tl = gsap.timeline()
  if (!strip || !view) {
    swap()
    return tl
  }

  const from = Number(gsap.getProperty(strip, 'x')) || 0
  const toX = artboardX(strip, view, to)
  const w = view.clientWidth
  const h = view.clientHeight
  const dir = toX <= from ? 1 : -1

  strip.dataset.panning = '1'
  tl.eventCallback('onComplete', () => {
    delete strip.dataset.panning
  })

  tl.to(strip, { x: toX, duration: 0.7, ease: 'power3.inOut' }, 0)
  tl.to(view, { scale: 0.92, duration: 0.35, ease: 'power2.inOut' }, 0).to(view, { scale: 1, duration: 0.35, ease: 'power2.inOut' }, 0.35)
  if (ruler) tl.to(ruler, { backgroundPositionX: `${toX}px`, duration: 0.7, ease: 'power3.inOut' }, 0)
  if (cursor) {
    tl.set(cursor, { opacity: 1, x: w * (dir > 0 ? 0.24 : 0.76), y: h * 0.62 }, 0)
      .to(cursor, { x: w * (dir > 0 ? 0.62 : 0.38), y: h * 0.46, duration: 0.7, ease: 'power2.inOut' }, 0)
      .to(cursor, { opacity: 0, duration: 0.14 }, 0.56)
  }

  swap()
  return tl
}

/**
 * Software: a tab click. The cursor dot travels to the target tab, the tab presses in, the content
 * area gets a hot-reload flash with a 1px scanline sweep, and the scene swaps at the flash peak.
 */
export const tabSwitch: Transition = (root, swap, to) => {
  const win = root.querySelector<HTMLElement>('.wi-s-win')
  const tabs = root.querySelectorAll<HTMLElement>('.wi-s-tab')
  const target = tabs[to]
  const cursor = root.querySelector<HTMLElement>('.wi-s-cursor')
  const flash = root.querySelector<HTMLElement>('.wi-s-flash')
  const scan = root.querySelector<HTMLElement>('.wi-s-scanline')
  const tl = gsap.timeline()
  if (!win || !target) {
    swap()
    return tl
  }

  const wr = win.getBoundingClientRect()
  const tr = target.getBoundingClientRect()
  const x = tr.left - wr.left + tr.width / 2
  const y = tr.top - wr.top + tr.height / 2

  if (cursor) {
    tl.set(cursor, { xPercent: -50, yPercent: -50, opacity: 1 }, 0)
      .fromTo(cursor, { x: wr.width * 0.5, y: wr.height * 0.7 }, { x, y, duration: 0.2, ease: 'power2.inOut' }, 0)
  }
  tl.to(target, { scale: 0.96, duration: 0.09, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 0.16)
    .to(target, { backgroundColor: '#f6e7b5', color: '#1d1500', opacity: 1, duration: 0.07 }, 0.2)
  if (flash) tl.to(flash, { opacity: 0.06, duration: 0.06 }, 0.24).to(flash, { opacity: 0, duration: 0.16 }, 0.34)
  if (scan) tl.fromTo(scan, { y: 0, opacity: 0.55 }, { y: win.clientHeight, opacity: 0, duration: 0.3, ease: 'power2.in' }, 0.24)
  tl.add(swap, 0.3)
  if (cursor) tl.to(cursor, { opacity: 0, duration: 0.12 }, 0.48)
  tl.eventCallback('onComplete', () => {
    gsap.set(target, { clearProps: 'backgroundColor,color,opacity,transform' })
  })
  return tl
}

/** Fallback for a card whose real transition is not built: fades `.wi-view` out and back in. */
export const crossfade: Transition = (root, swap) => {
  const view = root.querySelector('.wi-view') ?? {}
  return gsap.timeline().to(view, { opacity: 0, duration: 0.2 }).add(swap).to(view, { opacity: 1, duration: 0.3 })
}

/** One transition per card. */
export const TRANSITIONS: Record<SlabId, Transition> = {
  game: pixelWipe,
  design: canvasPan,
  software: tabSwitch,
}
