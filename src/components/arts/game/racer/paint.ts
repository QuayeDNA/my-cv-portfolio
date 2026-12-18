import { frameAt } from './script'

/** Applies one frame of the script to the SVG's data-r elements. */
export function paint(svg: SVGSVGElement, t: number) {
  const f = frameAt(t)
  const all = (id: string) => svg.querySelectorAll<SVGElement>(`[data-r="${id}"]`)
  const one = (id: string) => svg.querySelector<SVGElement>(`[data-r="${id}"]`)
  const attr = (id: string, name: string, v: string) => one(id)?.setAttribute(name, v)

  attr('sun', 'transform', f.sun)
  attr('mtnFar', 'transform', f.mtnFar)
  attr('mtnNear', 'transform', f.mtnNear)
  attr('roadBase', 'd', f.roadBase)
  ;(['roadA', 'roadB', 'grassA', 'grassB', 'rumR', 'rumW', 'dash'] as const).forEach((k) => attr(k, 'd', f.d[k]))
  all('post').forEach((el, i) => {
    el.setAttribute('transform', f.posts[i].transform)
    el.setAttribute('opacity', String(f.posts[i].opacity))
  })
  attr('rival', 'transform', f.rival.transform)
  attr('rival', 'opacity', String(f.rival.opacity))
  attr('player', 'transform', f.player)
  attr('whoosh', 'opacity', String(f.whoosh))
  all('rev').forEach((el, i) => el.setAttribute('fill', f.rev[i]))
  const kmh = one('kmh')
  if (kmh) kmh.textContent = String(f.kmh)
  const place = one('place')
  if (place) {
    place.setAttribute('transform', f.placeTransform)
    place.querySelectorAll('text').forEach((tx) => (tx.textContent = f.place))
  }
  attr('banner', 'transform', f.banner.transform)
  attr('banner', 'opacity', String(f.banner.opacity))
}