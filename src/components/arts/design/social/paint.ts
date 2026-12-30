import { svgRefs } from '../../svgRefs'
import { frameAt } from './script'

/** Applies one frame of the social script to the SVG's data-r elements. */
export function paint(svg: SVGSVGElement, t: number) {
  const f = frameAt(t)
  const r = svgRefs(svg)
  const one = (id: string) => r[id]?.[0]
  const set = (id: string, attr: string, v: string | number) => one(id)?.setAttribute(attr, String(v))

  set('bgClip', 'width', f.bgW)
  set('dots', 'opacity', f.dots)

  const photo = one('photo')
  if (photo) {
    photo.setAttribute('opacity', String(f.photo.opacity))
    photo.setAttribute('transform', `translate(20 ${13 + f.photo.y}) rotate(${f.photo.rot}) scale(${f.photo.scale}) translate(-20 -13)`)
  }

  set('line0', 'transform', `translate(0 ${f.lines[0].dy})`)
  set('line1', 'transform', `translate(0 ${f.lines[1].dy})`)

  const badge = one('badge')
  if (badge) {
    badge.setAttribute('opacity', String(f.badge.opacity))
    badge.setAttribute('transform', `translate(29 8) scale(${f.badge.scale})`)
  }

  set('sel', 'opacity', f.sel)

  const shadow = one('shadow')
  if (shadow) {
    shadow.setAttribute('rx', String(f.shadow.rx))
    shadow.setAttribute('opacity', String(f.shadow.opacity))
  }

  set('main', 'transform', `translate(${f.main.tx} ${f.main.ty}) scale(${f.main.s})`)

  const story = one('story')
  if (story) {
    story.setAttribute('opacity', String(f.story.opacity))
    story.setAttribute('transform', `translate(${f.story.dx} ${f.story.dy})`)
  }
  const banner = one('banner')
  if (banner) {
    banner.setAttribute('opacity', String(f.banner.opacity))
    banner.setAttribute('transform', `translate(${f.banner.dx} ${f.banner.dy})`)
  }

  for (let i = 0; i < 3; i++) set(`label${i}`, 'opacity', f.labels[i].opacity)

  const cursor = one('cursor')
  if (cursor) {
    cursor.setAttribute('opacity', String(f.cursor.opacity))
    cursor.setAttribute('transform', `translate(${f.cursor.x} ${f.cursor.y}) scale(${f.cursor.press})`)
  }
}
