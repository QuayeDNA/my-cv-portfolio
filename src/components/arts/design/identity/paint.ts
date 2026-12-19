import { frameAt } from './script'

/** Applies one frame of the identity script to the scene's data-r elements (both SVG layers). */
export function paint(svg: ParentNode, t: number) {
  const f = frameAt(t)
  const one = (id: string) => svg.querySelector<SVGElement>(`[data-r="${id}"]`)
  const set = (id: string, attr: string, v: string | number) => one(id)?.setAttribute(attr, String(v))

  const grid = one('grid')
  if (grid) grid.setAttribute('opacity', String(f.gridOpacity))
  set('gridClip', 'width', f.gridClip)

  for (const id of ['c1', 'c2'] as const) {
    const el = one(id)
    el?.setAttribute('stroke-dashoffset', String(f[id]))
    el?.setAttribute('opacity', String(f.guideOpacity))
  }

  svg.querySelectorAll<SVGElement>('[data-r="swatch"]').forEach((el, i) => {
    const c = f.swatchCentres[i]
    const s = f.swatches[i]
    el.setAttribute('transform', `translate(${c.x} ${c.y}) scale(${s.s})`)
    el.setAttribute('opacity', String(s.o))
  })

  one('clear')?.setAttribute('opacity', String(f.clear))

  const cursor = one('cursor')
  if (cursor) {
    cursor.setAttribute('opacity', String(f.cursor.opacity))
    cursor.setAttribute('transform', `translate(${f.cursor.x} ${f.cursor.y}) scale(${f.cursor.press})`)
  }

  const file = one('file')
  if (file) {
    file.setAttribute('opacity', String(f.file.opacity))
    file.setAttribute('transform', `translate(0 ${f.file.y})`)
  }
}
