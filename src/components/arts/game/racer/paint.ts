import { svgRefs } from '../../svgRefs'
import { frameAt } from './script'

/** Applies one frame of the script to the SVG's data-r elements. */
export function paint(svg: SVGSVGElement, t: number) {
  const f = frameAt(t)
  const r = svgRefs(svg)
  const one = (id: string) => r[id]?.[0]
  const attr = (id: string, name: string, v: string | number) => one(id)?.setAttribute(name, String(v))

  attr('sun', 'transform', f.sun)
  attr('mtnFar', 'transform', f.mtnFar)
  attr('mtnNear', 'transform', f.mtnNear)
  attr('roadBase', 'd', f.roadBase)
  ;(['roadA', 'roadB', 'grassA', 'grassB', 'rumR', 'rumW', 'dash'] as const).forEach((k) => attr(k, 'd', f.d[k]))
  ;(r.post ?? []).forEach((el, i) => {
    const p = f.posts[i]
    if (!p) return
    el.setAttribute('transform', p.transform)
    el.setAttribute('opacity', String(p.opacity))
  })
  attr('rival', 'transform', f.rival.transform)
  attr('rival', 'opacity', f.rival.opacity)
  attr('player', 'transform', f.player)
  attr('whoosh', 'opacity', f.whoosh)
  ;(r.rev ?? []).forEach((el, i) => {
    const fill = f.rev[i]
    if (fill) el.setAttribute('fill', fill)
  })
  const kmh = one('kmh')
  if (kmh) kmh.textContent = String(f.kmh)
  const place = one('place')
  if (place) {
    place.setAttribute('transform', f.placeTransform)
    place.querySelectorAll('text').forEach((tx) => (tx.textContent = f.place))
  }
  attr('banner', 'transform', f.banner.transform)
  attr('banner', 'opacity', f.banner.opacity)
}
