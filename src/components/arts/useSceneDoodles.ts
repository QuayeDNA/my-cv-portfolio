import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { prefersReduced } from '@/hooks/motion'

/**
 * Redraws a card's scene doodles whenever the scene changes (and when the slab opens).
 * Mirrors the game card: stroke draw-on for the lines, then the handwritten notes.
 */
export function useSceneDoodles(root: RefObject<HTMLDivElement | null>, scene: number, live: boolean, marker: string) {
  useEffect(() => {
    const art = root.current
    if (!art || !live || prefersReduced()) return
    const paths = art.querySelectorAll(`.${marker} path`)
    const notes = art.querySelectorAll(`.${marker}.wi-dd-note`)
    const tl = gsap
      .timeline({ delay: 0.55 })
      .fromTo(paths, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out' })
      .fromTo(notes, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.12, ease: 'power3.out' }, 0.15)
    return () => {
      tl.kill()
    }
  }, [root, scene, live, marker])
}
