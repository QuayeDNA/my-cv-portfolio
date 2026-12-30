import { svgRefs } from '../../svgRefs'
import { frameAt } from './script'

/** Applies one frame of the print script to the SVG's data-r elements. */
export function paint(svg: SVGSVGElement, t: number) {
  const f = frameAt(t)
  const r = svgRefs(svg)
  const one = (id: string) => r[id]?.[0]

  one('grid')?.setAttribute('opacity', String(f.gridOpacity))

  f.blocks.forEach((b, i) => {
    const el = one(`block${i}`)
    if (!el) return
    el.setAttribute('opacity', String(b.o))
    el.setAttribute('transform', `translate(0 ${b.y})`)
  })

  one('bandClip')?.setAttribute('width', String(f.bandW))
  one('quote')?.setAttribute('opacity', String(f.quote.o))
  one('anno')?.setAttribute('opacity', String(f.anno.o))
  one('footClip')?.setAttribute('width', String(f.footerW))
  one('crop')?.setAttribute('opacity', String(f.crop.o))

  const chip = one('chip')
  chip?.setAttribute('transform', `translate(20.75 36.5) scale(${f.chip.scale}) translate(-20.75 -36.5)`)
  one('check')?.setAttribute('opacity', String(f.check.o))

  const cursor = one('cursor')
  if (cursor) {
    cursor.setAttribute('opacity', String(f.cursor.opacity))
    cursor.setAttribute('transform', `translate(${f.cursor.x} ${f.cursor.y}) scale(${f.cursor.press})`)
  }
}
