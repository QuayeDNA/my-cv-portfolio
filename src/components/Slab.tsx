import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import gsap from 'gsap'
import type { SlabId } from './stage/config'
import { MOBILE_QUERY, prefersReduced, useMedia } from '@/hooks/motion'
import { SceneIcon } from './stage/icons'
import { SceneTabs } from './SceneTabs'
import { useStage } from '@/hooks/useStage'

export type SlabProps = {
  id: SlabId
  index: number
  title: string
  blurb: string
  active: boolean
  /** false until the entrance animation has revealed the section */
  ready: boolean
  onSelect: () => void
  /** receives `live` (open and revealed) and the current scene index; the Slab owns the scene player */
  art: (live: boolean, scene: number) => ReactNode
}

/**
 * One slab: opens/closes by tweening flex-grow, fades its text in with a stagger,
 * redraws its doodles, and shifts its layers with the pointer (parallax, see data-d).
 * The artwork itself lives in `art` and is fully independent of this shell.
 */
export function Slab({ id, index, title, blurb, active, ready, onSelect, art }: SlabProps) {
  const ref = useRef<HTMLElement>(null)
  const ctx = useRef<gsap.Context | null>(null)
  const mobile = useMedia(MOBILE_QUERY)
  const [inView, setInView] = useState(false)
  // Only let the open slab run its scene clock/autoplay while it is actually on screen.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      root: el.closest('.sheet'),
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const live = active && ready && inView
  const { scene, goTo, scenes, seconds } = useStage(id, live, ref)

  useLayoutEffect(() => {
    ctx.current = gsap.context(() => {}, ref)
    return () => ctx.current?.revert()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!ready || !el || !ctx.current) return
    const reduce = prefersReduced()
    const t = reduce ? 0 : 0.85

    ctx.current.add(() => {
      const q = gsap.utils.selector(el)
      gsap.to(el, { flexGrow: active ? (mobile ? 5.2 : 3.4) : 1, duration: t, ease: 'power3.inOut', overwrite: 'auto' })
      // --open (0..1) drives the whole stage: porthole clip, art scale, scrim, rail (see the v2 block in what.css)
      gsap.to(el, { '--open': active ? 1 : 0, duration: t, ease: 'power3.inOut', overwrite: 'auto' })
      // opacity (not autoAlpha) so the vertical title button stays keyboard-focusable while faded out
      gsap.to(q('.wi-t-v, .wi-num, .wi-picto'), {
        opacity: active ? 0 : 1,
        duration: t ? 0.3 : 0,
        delay: active ? 0 : t * 0.45,
        overwrite: 'auto',
      })
      if (!active) return
      gsap.fromTo(
        q('.wi-body h3, .wi-body p, .wi-tab'),
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: reduce ? 0 : 0.6, stagger: reduce ? 0 : 0.07, delay: t * 0.45, ease: 'power3.out', overwrite: 'auto' },
      )
      gsap.fromTo(
        q('.wi-dd path'),
        { strokeDashoffset: 100 },
        { strokeDashoffset: 0, duration: reduce ? 0 : 0.8, stagger: reduce ? 0 : 0.08, delay: t * 0.5, ease: 'power2.out', overwrite: 'auto' },
      )
      gsap.fromTo(
        q('.wi-dd-note'),
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: reduce ? 0 : 0.5, stagger: reduce ? 0 : 0.15, delay: t * 0.7, ease: 'power3.out', overwrite: 'auto' },
      )
    })
  }, [active, ready, mobile])

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    // Touch drags scroll the sheet; don't run pointer parallax or layout reads for them.
    if (e.pointerType !== 'mouse' || !active || !el || prefersReduced()) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    gsap.utils.toArray<HTMLElement>('[data-d]', el).forEach((n) => {
      const d = Number(n.dataset.d)
      gsap.to(n, { xPercent: px * d, yPercent: py * d * 0.6, duration: 0.7, ease: 'power2.out', overwrite: 'auto' })
    })
  }
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (e.pointerType !== 'mouse' || !el) return
    gsap.to(gsap.utils.toArray<HTMLElement>('[data-d]', el), { xPercent: 0, yPercent: 0, duration: 0.8, ease: 'power3.out' })
  }

  return (
    <article
      ref={ref}
      className={`wi-slab wi-slab--${id}${active ? ' is-on' : ''}`}
      aria-label={title}
      onClick={onSelect}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="wi-stage">{art(live, scene)}</div>
      <div className="wi-scrim" aria-hidden="true" />

      {/* stories rail: one segment per scene, the current one fills over the scene's duration */}
      <div className="wi-rail" aria-hidden="true">
        {scenes.map((m, i) => (
          <i key={m.id} className={i < scene ? 'is-done' : i === scene ? 'is-cur' : ''}>
            {i === scene && <b key={scene} className="wi-prog" style={{ animationDuration: `${seconds}s`, animationPlayState: live ? 'running' : 'paused' }} />}
          </i>
        ))}
      </div>
      {/* tap the left / right edge of an open slab to step through the scenes */}
      <button type="button" tabIndex={-1} className="wi-tap wi-tap--prev" aria-label="Previous demo" onClick={(e) => { e.stopPropagation(); goTo((scene + scenes.length - 1) % scenes.length) }} />
      <button type="button" tabIndex={-1} className="wi-tap wi-tap--next" aria-label="Next demo" onClick={(e) => { e.stopPropagation(); goTo((scene + 1) % scenes.length) }} />

      <span className="wi-num">{String(index + 1).padStart(2, '0')}</span>
      <button
        type="button"
        className="wi-t-v"
        aria-expanded={active}
        aria-controls={`wi-body-${id}`}
        onClick={(e) => {
          e.stopPropagation()
          onSelect()
        }}
        onFocus={onSelect}
      >
        {title}
      </button>
      <span className="wi-picto" aria-hidden="true">
        <SceneIcon id={scenes[0].id} />
      </span>

      <div className="wi-body" id={`wi-body-${id}`}>
        <h3>{title}</h3>
        <p>{blurb}</p>
        <SceneTabs title={title} scenes={scenes} scene={scene} goTo={goTo} seconds={seconds} live={live} />
      </div>
    </article>
  )
}
