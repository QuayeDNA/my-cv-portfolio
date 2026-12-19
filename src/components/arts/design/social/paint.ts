import { frameAt } from './script'

/** Applies one frame of the social script to the SVG's data-r elements. */
export function paint(svg: SVGSVGElement, t: number) {
  const f = frameAt(t)
  const one = (id: string) => svg.querySelector<SVGElement>(`[data-r="${id}"]`)

  one('bgClip')?.setAttribute('width', String(f.bgW))
  one('dots')?.setAttribute('opacity', String(f.dots))

  const photo = one('photo')
  if (photo) {
    photo.setAttribute('opacity', String(f.photo.opacity))
    photo.setAttribute('transform', `translate(20 ${13 + f.photo.y}) rotate(${f.photo.rot}) scale(${f.photo.scale}) translate(-20 -13)`)
  }

  one('line0')?.setAttribute('transform', `translate(0 ${f.lines[0].dy})`)
  one('line1')?.setAttribute('transform', `translate(0 ${f.lines[1].dy})`)

  const badge = one('badge')
  if (badge) {
    badge.setAttribute('opacity', String(f.badge.opacity))
    badge.setAttribute('transform', `translate(29 8) scale(${f.badge.scale})`)
  }

  one('sel')?.setAttribute('opacity', String(f.sel))

  const shadow = one('shadow')
  if (shadow) {
    shadow.setAttribute('rx', String(f.shadow.rx))
    shadow.setAttribute('opacity', String(f.shadow.opacity))
  }

  one('main')?.setAttribute('transform', `translate(${f.main.tx} ${f.main.ty}) scale(${f.main.s})`)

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

  for (let i = 0; i < 3; i++) one(`label${i}`)?.setAttribute('opacity', String(f.labels[i].opacity))

  const cursor = one('cursor')
  if (cursor) {
    cursor.setAttribute('opacity', String(f.cursor.opacity))
    cursor.setAttribute('transform', `translate(${f.cursor.x} ${f.cursor.y}) scale(${f.cursor.press})`)
  }
}
