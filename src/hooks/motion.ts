import { useEffect, useState } from 'react'

export const MOBILE_QUERY = '(max-width: 767px)'
/** Narrow viewport or touch-first device: used to skip or thin expensive per-frame work. */
export const HANDHELD_QUERY = `${MOBILE_QUERY}, (pointer: coarse)`

export const isHandheld = () =>
  typeof window !== 'undefined' && window.matchMedia(HANDHELD_QUERY).matches

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Reactive matchMedia. Used so the slab sizes re-tween when you cross the mobile breakpoint. */
export function useMedia(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatches(mq.matches)
    mq.addEventListener('change', on)
    on()
    return () => mq.removeEventListener('change', on)
  }, [query])
  return matches
}