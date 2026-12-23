/**
 * One shared animation loop for every band on the page, plus a scroll-velocity reader.
 * Bands subscribe only while they are on screen. `boost` (0..) rises with scroll speed and decays when you stop;
 * `dir` is the sign of the last scroll movement (+1 down, -1 up).
 */
type Sub = (dt: number, boost: number, dir: number) => void

const subs = new Set<Sub>()
const lastY = new WeakMap<object, number>()
let raf = 0
let last = 0
let boost = 0
let dir = 1
let pending = 0 // scroll distance since the last frame, px

function onScroll(e: Event) {
  const t = e.target as Element | Document
  const y = t instanceof Element ? t.scrollTop : window.scrollY
  const prev = lastY.get(t) ?? y
  lastY.set(t, y)
  const dy = y - prev
  if (dy !== 0) {
    pending += Math.abs(dy)
    dir = dy > 0 ? 1 : -1
  }
}

function tick(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  const velocity = dt > 0 ? pending / dt : 0 // px per second
  pending = 0
  const target = Math.min(4, velocity / 700) // 700px/s of scrolling = +1x speed, capped at +4x
  boost += (target - boost) * (1 - Math.exp(-dt * (target > boost ? 10 : 2.5))) // quick to rise, slow to settle
  subs.forEach((fn) => fn(dt, boost, dir))
  raf = requestAnimationFrame(tick)
}

export function subscribe(fn: Sub) {
  if (subs.size === 0) {
    document.addEventListener('scroll', onScroll, { capture: true, passive: true })
    last = performance.now()
    raf = requestAnimationFrame(tick)
  }
  subs.add(fn)
  return () => {
    subs.delete(fn)
    if (subs.size === 0) {
      cancelAnimationFrame(raf)
      document.removeEventListener('scroll', onScroll, { capture: true } as EventListenerOptions)
      boost = 0
    }
  }
}