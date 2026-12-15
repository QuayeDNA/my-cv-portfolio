import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReduced } from './motion'

/** Converts "n % of the slab's height" (what cqh means in the CSS) into pixels for GSAP. */
export type Units = (n: number) => () => number

/**
 * Runs a scene's looping animations only while its slab is open.
 * `build` creates the animations (selectors are scoped to the returned ref); they start paused.
 */
export function useIdle(build: (U: Units) => gsap.core.Animation[], live: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  const anims = useRef<gsap.core.Animation[]>([])

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const slab = root.closest<HTMLElement>('.wi-slab')
    const U: Units = (n) => () => (n * (slab?.offsetHeight ?? 560)) / 100
    const ctx = gsap.context(() => {
      anims.current = build(U)
      anims.current.forEach((a) => a.pause())
    }, root)
    return () => ctx.revert()
    // build is a module-level function per scene, so it never changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (prefersReduced()) return
    anims.current.forEach((a) => (live ? a.play() : a.pause()))
  }, [live])

  return ref
}