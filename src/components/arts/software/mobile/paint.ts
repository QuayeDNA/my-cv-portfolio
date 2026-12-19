import { refs } from '../refs'
import { frameAt } from './script'

const u = (n: number) => `calc(${n.toFixed(3)} * var(--u))`

/** Applies one frame of the mobile script to the DOM via cached data-r refs (no layout reads). */
export function paint(root: HTMLElement, t: number) {
  const f = frameAt(t)
  const r = refs(root)

  if (r.phone) {
    r.phone.style.opacity = String(f.phone.o)
    r.phone.style.transform = `translate3d(${u(f.phone.x)},${u(f.phone.y)},0)`
  }

  f.cards.forEach((c, i) => {
    const el = r[`card${i}`]
    if (!el) return
    el.style.opacity = String(c.o)
    el.style.transform = `translate(${u(c.x)},${u(c.y)}) rotate(${c.rot.toFixed(2)}deg) scale(${c.scale})`
  })
  if (r.yes) r.yes.style.opacity = String(f.tints.yes)
  if (r.no) r.no.style.opacity = String(f.tints.no)

  if (r.touch) {
    r.touch.style.opacity = String(f.touch.o)
    r.touch.style.transform = `translate(calc(${u(f.touch.x)} - 50%),calc(${u(f.touch.y)} - 50%)) scale(${f.touch.scale})`
  }

  if (r.sheet) {
    r.sheet.style.opacity = String(f.sheet.o)
    r.sheet.style.transform = `translateY(${u(f.sheet.y)})`
  }
  if (r.btn) r.btn.style.transform = `scale(${f.btn})`
  if (r.ripple) {
    r.ripple.style.opacity = String(f.ripple.o)
    r.ripple.style.transform = `translate(-50%,-50%) scale(${f.ripple.scale})`
  }

  if (r.annoSwipe) r.annoSwipe.style.opacity = String(f.anno.swipe)
  if (r.annoTap) r.annoTap.style.opacity = String(f.anno.tap)
}
