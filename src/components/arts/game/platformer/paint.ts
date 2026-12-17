import { frameAt } from './script'

/** Applies one frame of the script to the SVG's data-r elements. Cheap enough to run every tick. */
export function paint(svg: SVGSVGElement, t: number) {
  const f = frameAt(t)
  const one = (id: string) => svg.querySelector<SVGElement>(`[data-r="${id}"]`)
  const set = (id: string, v: string) => one(id)?.setAttribute('transform', v)
  set('far', f.far)
  set('mid', f.mid)
  set('trees', f.trees)
  set('clouds', f.clouds)
  set('sun', f.sun)
  set('world', f.world)
  set('hero', f.hero)
  set('feetL', f.feetL)
  set('feetR', f.feetR)
  set('counter', f.counter)
  set('flagCloth', f.flagCloth)
  const text = one('count')
  if (text) text.textContent = `×${String(f.coinCount).padStart(2, '0')}`

  const coinEls = svg.querySelectorAll<SVGElement>('[data-r="coin"]')
  f.coins.forEach((c, i) => {
    coinEls[i]?.setAttribute('transform', c.transform)
    coinEls[i]?.setAttribute('opacity', String(c.opacity))
  })
  const blob = one('blob')
  blob?.setAttribute('transform', f.blob.transform)
  blob?.setAttribute('opacity', String(f.blob.opacity))
  svg.querySelectorAll<SVGElement>('[data-r="puff"]').forEach((el, i) => {
    const p = f.puff[i]
    el.setAttribute('cx', String(p.cx))
    el.setAttribute('cy', String(p.cy))
    el.setAttribute('r', String(p.r))
    el.setAttribute('opacity', String(p.opacity))
  })
  svg.querySelectorAll<SVGElement>('[data-r="burst"]').forEach((el, i) => {
    const b = f.burst[i]
    el.setAttribute('cx', String(b.cx))
    el.setAttribute('cy', String(b.cy))
    el.setAttribute('opacity', String(b.opacity))
  })
  const banner = one('banner')
  banner?.setAttribute('transform', f.banner.transform)
  banner?.setAttribute('opacity', String(f.banner.opacity))
}