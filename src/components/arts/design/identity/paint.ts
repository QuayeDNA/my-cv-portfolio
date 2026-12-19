import { frameAt } from './script'

/** Applies one frame of the identity script to the SVG's data-r elements. */
export function paint(svg: SVGSVGElement, t: number) {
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

  const mark = one('mark')
  mark?.setAttribute('transform', `translate(${f.markDX} 0)`)
  const clipG = one('markClipG')
  clipG?.setAttribute('clip-path', f.clipped ? 'url(#wi-id-mark)' : 'none')
  set('markClip', 'width', f.markClip)

  const pen = one('pen')
  if (pen) {
    pen.setAttribute('x1', String(f.pen.x1))
    pen.setAttribute('x2', String(f.pen.x2))
    pen.setAttribute('y1', String(f.pen.y1))
    pen.setAttribute('y2', String(f.pen.y2))
    pen.setAttribute('opacity', String(f.pen.opacity))
  }
  const dot = one('penDot')
  if (dot) {
    dot.setAttribute('transform', `translate(20 16) scale(${f.penDot}) translate(-20 -16)`)
    dot.setAttribute('opacity', String(f.penDot > 0.01 ? 1 : 0))
  }

  one('handles')?.setAttribute('opacity', String(f.handles))

  svg.querySelectorAll<SVGElement>('[data-r="swatch"]').forEach((el, i) => {
    const c = f.swatchCentres[i]
    const s = f.swatches[i]
    el.setAttribute('transform', `translate(${c.x} ${c.y}) scale(${s.s})`)
    el.setAttribute('opacity', String(s.o))
  })

  const word = one('word')
  word?.setAttribute('opacity', String(f.word.opacity))
  word?.setAttribute('transform', `translate(0 ${f.word.y})`)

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
