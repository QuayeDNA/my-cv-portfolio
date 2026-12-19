import { refs } from '../refs'
import { frameAt } from './script'

const u = (n: number) => `calc(${n.toFixed(3)} * var(--u))`
const STAGES = ['Parsing', 'Matching', 'Checking']

/** Applies one frame of the desktop script to the DOM via cached data-r refs (no layout reads). */
export function paint(root: HTMLElement, t: number) {
  const f = frameAt(t)
  const r = refs(root)

  if (r.drop) {
    r.drop.style.borderStyle = f.drop.landed ? 'solid' : 'dashed'
    r.drop.style.borderColor = f.drop.landed
      ? '#1d1500'
      : `rgba(29,21,0,${(0.3 + 0.35 * f.drop.pulse).toFixed(3)})`
    r.drop.style.transform = f.drop.landed ? 'none' : `scale(${(1 + 0.012 * f.drop.pulse).toFixed(4)})`
  }
  if (r.dropText) r.dropText.style.opacity = String(f.drop.textO)

  f.chips.forEach((c, i) => {
    const el = r[`chip${i}`]
    if (!el) return
    el.style.opacity = String(c.o)
    el.style.transform = `translate(${u(c.dx)},${u(c.dy)}) rotate(${c.rot.toFixed(2)}deg)`
  })

  if (r.fill) r.fill.style.transform = `scaleX(${(f.prog.w / 100).toFixed(4)})`
  if (r.stage) r.stage.textContent = STAGES[f.prog.stage]
  if (r.pct) r.pct.textContent = `${Math.round(f.prog.w)}%`
  f.prog.st.forEach((o, i) => {
    const el = r[`st${i}`]
    if (!el) return
    el.style.opacity = String(o)
    el.style.fontWeight = i === f.prog.stage ? '700' : '500'
  })
  if (r.ok) r.ok.textContent = String(f.ok)
  if (r.bad) r.bad.textContent = String(f.bad)

  f.rows.forEach((row, i) => {
    const el = r[`row${i}`]
    if (!el) return
    el.style.opacity = String(row.o)
    el.style.transform = `translateY(${u(row.y)}) scale(${row.s})`
  })
  if (r.totalRow) r.totalRow.style.opacity = String(f.totalO)
  if (r.total) r.total.textContent = `$${f.totalN.toLocaleString('en-US')}`

  if (r.export) r.export.style.transform = `translateY(${u(f.exp.y)}) scale(${f.exp.s})`
  if (r.badge) {
    r.badge.style.opacity = String(f.badge.o)
    r.badge.style.transform = `scale(${f.badge.s})`
  }
  f.outs.forEach((o, i) => {
    const el = r[`out${i}`]
    if (!el) return
    el.style.opacity = String(o.o)
    el.style.transform = `scale(${o.s})`
  })
}
