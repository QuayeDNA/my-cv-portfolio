import { refs } from '../refs'
import { frameAt } from './script'

const u = (n: number) => `calc(${n.toFixed(3)} * var(--u))`

/** Applies one frame of the web script to the DOM via cached data-r refs (no layout reads). */
export function paint(root: HTMLElement, t: number) {
  const f = frameAt(t)
  const r = refs(root)

  if (r.code) r.code.style.transform = `translate3d(${f.codeX}%,0,0)`
  if (r.prev) r.prev.style.transform = `translate3d(${f.prevX}%,0,0)`

  f.lines.forEach((clip, i) => {
    const el = r[`line${i}`]
    if (el) el.style.clipPath = `inset(0 ${100 - clip}% 0 0)`
  })
  if (r.reload) r.reload.style.opacity = String(f.reload)

  if (r.nav) {
    r.nav.style.transform = `translateY(${f.nav.y}%)`
    r.nav.style.opacity = String(f.nav.o)
  }
  if (r.headIn) {
    r.headIn.style.transform = `translateY(${f.head.y}%)`
    r.headIn.style.opacity = String(f.head.o)
  }

  for (let i = 0; i < 3; i++) {
    const el = r[`card${i}`]
    if (!el) continue
    const c = f.cards[i]
    el.style.opacity = String(c.o)
    if (i === 1) {
      const h = f.hoverCard
      el.style.transform = `translateY(calc(${c.y}% + ${u(h.y)})) rotate(${h.rot.toFixed(2)}deg) scale(${h.scale.toFixed(3)})`
      el.style.boxShadow = `0 ${u(1.6 * h.shadow)} ${u(3.2 * h.shadow)} rgba(29,21,0,${0.28 * h.shadow})`
    } else {
      el.style.transform = `translateY(${c.y}%)`
    }
  }
  if (r.hi) r.hi.style.opacity = String(f.hi)

  if (r.scroll) r.scroll.style.transform = `translateY(${f.scrollY}%)`
  if (r.parallax) r.parallax.style.transform = `translateY(${u(f.parallaxY)})`
  if (r.ship) r.ship.style.clipPath = `inset(0 ${100 - f.ship}% 0 0)`
  if (r.caret) r.caret.style.opacity = String(f.caret)

  if (r.cursor) {
    r.cursor.style.opacity = String(f.cursor.opacity)
    r.cursor.style.transform = `translate(${u(f.cursor.x)},${u(f.cursor.y)})`
  }
}
