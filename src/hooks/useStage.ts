import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import gsap from 'gsap'
import { prefersReduced } from './motion'
import { STAGES, type SlabId } from '@/components/stage/config'
import { TRANSITIONS } from '@/components/stage/transitions'

/**
 * Scene player shared by all three cards: which scene is showing, autoplay while the slab is open,
 * and `goTo` (runs the card's transition, swapping the scene at its midpoint).
 * Owned by Slab; the artwork just receives `scene` and `live`.
 */
export function useStage(id: SlabId, live: boolean, root: RefObject<HTMLElement | null>) {
  const { seconds, scenes } = STAGES[id]
  const [scene, setScene] = useState(0)
  const run = useRef<gsap.core.Timeline | null>(null)
  const reduce = prefersReduced()

  const goTo = useCallback(
    (to: number) => {
      const el = root.current
      if (to === scene || run.current?.isActive()) return
      if (reduce || !el) {
        setScene(to)
        return
      }
      run.current = TRANSITIONS[id](el, () => setScene(to), to)
    },
    [id, scene, reduce, root],
  )

  useEffect(() => {
    if (!live || reduce) return
    const call = gsap.delayedCall(seconds, () => goTo((scene + 1) % scenes.length))
    return () => {
      call.kill()
    }
  }, [live, reduce, seconds, scene, scenes.length, goTo])

  useEffect(() => () => void run.current?.kill(), [])

  return { scene, goTo, scenes, seconds }
}