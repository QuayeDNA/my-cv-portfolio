/** Cached `[data-r]` lookups for SVG scenes so per-frame paint never re-queries the DOM. */
type SvgRefs = Record<string, SVGElement[]>

const cache = new WeakMap<ParentNode, SvgRefs>()

export function svgRefs(root: ParentNode): SvgRefs {
  let map = cache.get(root)
  if (!map) {
    map = {}
    root.querySelectorAll<SVGElement>('[data-r]').forEach((el) => {
      const key = el.getAttribute('data-r')
      if (!key) return
      const list = (map![key] ??= [])
      list.push(el)
    })
    cache.set(root, map)
  }
  return map
}
