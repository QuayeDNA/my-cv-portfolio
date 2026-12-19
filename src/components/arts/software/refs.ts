/** Cached `data-r` lookups for the DOM scenes so paint never re-queries per frame. */
export type Refs = Record<string, HTMLElement>

const cache = new WeakMap<HTMLElement, Refs>()

export function refs(root: HTMLElement): Refs {
  let map = cache.get(root)
  if (!map) {
    map = {}
    root.querySelectorAll<HTMLElement>('[data-r]').forEach((el) => {
      const key = el.dataset.r
      if (key) map![key] = el
    })
    cache.set(root, map)
  }
  return map
}
