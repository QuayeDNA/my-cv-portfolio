import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import '@/styles/what.css'
import { Doodle, PATHS } from './arts/doodle'
import { prefersReduced } from '@/hooks/motion'
import { Slab, type SlabProps } from './Slab'
import { DesignArt } from './arts/designArt'
import { GameArt } from './arts/gameArt'
import { SoftwareArt } from './arts/softwareArt'

type SlabData = Pick<SlabProps, 'id' | 'title' | 'blurb' | 'art'>

// Copy is placeholder. Edit here; each scene is its own component under ./arts.
const SLABS: SlabData[] = [
  {
    id: 'game',
    title: 'Game development',
    blurb: '2D worlds with real game feel: movement, systems and the little squash-and-stretch that makes it fun.',
    art: (live) => <GameArt live={live} />,
  },
  {
    id: 'design',
    title: 'Graphic design',
    blurb: 'Identities, layouts and type that hold together, from logo marks to the posters and rate cards around them.',
    art: (live, scene) => <DesignArt live={live} scene={scene} />,
  },
  {
    id: 'software',
    title: 'Software development',
    blurb: 'Interfaces and tools built end to end, with motion treated as part of the design rather than an afterthought.',
    art: (live, scene) => <SoftwareArt live={live} scene={scene} />,
  },
]

/**
 * `scroller`: the element or selector that actually scrolls. Leave it out when the page scrolls.
 * If the Hello panel does not scroll, the entrance fires as soon as the section is in view.
 */
export function WhatIDo({ scroller }: { scroller?: string | Element }) {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(() => prefersReduced())

  useLayoutEffect(() => {
    if (prefersReduced()) return
    gsap.registerPlugin(ScrollTrigger)
    // Resolve the scroller outside gsap.context: context selector strings are scoped to `root`,
    // which is inside the sheet, so an ancestor selector like "#sheet" would not match there.
    const scrollerEl = typeof scroller === 'string' ? document.querySelector(scroller) : scroller
    const ctx = gsap.context(() => {
      const slabs = gsap.utils.toArray<HTMLElement>('.wi-slab')
      gsap.set(slabs, { autoAlpha: 0, y: 70, clipPath: 'inset(16% 0% 0% 0% round 24px)' })
      gsap.set('.wi-w > span', { yPercent: 115 })
      gsap.set('.wi-kicker', { autoAlpha: 0, rotation: -8 })
      gsap.set('.wi-dd-u', { clipPath: 'inset(0 100% 0 0)' })
      gsap.set('.wi-h-spark path', { strokeDashoffset: 100 })

      ScrollTrigger.create({
        trigger: root.current,
        scroller: scrollerEl,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          gsap
            .timeline()
            .to('.wi-kicker', { autoAlpha: 1, rotation: -2, duration: 0.6, ease: 'back.out(2)' })
            .to('.wi-w > span', { yPercent: 0, duration: 0.9, stagger: 0.1, ease: 'power4.out' }, '<0.1')
            .to(slabs, { autoAlpha: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1, stagger: 0.13, ease: 'power3.out' }, '<0.2')
            .to('.wi-dd-u', { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power2.out' }, '-=0.55')
            .to('.wi-h-spark path', { strokeDashoffset: 0, duration: 0.6, stagger: 0.2, ease: 'power2.out' }, '<0.1')
            .add(() => setReady(true), '-=0.35')
        },
      })
      // gentle drift on the headline while the section scrolls through (needs a scrolling page; harmless otherwise)
      gsap.to('.wi-h2', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, scroller: scrollerEl, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.to('.wi-dd-wig', { rotation: 10, transformOrigin: '50% 50%', yoyo: true, repeat: -1, duration: 1.4, ease: 'sine.inOut', stagger: 0.25 })
    }, root)
    return () => ctx.revert()
  }, [scroller])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const fwd = e.key === 'ArrowRight' || e.key === 'ArrowDown'
    const back = e.key === 'ArrowLeft' || e.key === 'ArrowUp'
    if (!fwd && !back) return
    if (!(e.target as HTMLElement).classList.contains('wi-t-v')) return
    e.preventDefault()
    const next = (active + (fwd ? 1 : SLABS.length - 1)) % SLABS.length
    setActive(next)
    const btns = e.currentTarget.querySelectorAll<HTMLButtonElement>('.wi-t-v')
    requestAnimationFrame(() => btns[next]?.focus())
  }

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      const i = SLABS.findIndex((s) => s.id === id)
      if (i >= 0) setActive(i)
      if (i < 0 && id !== 'top') return
      const target = root.current
      if (!target) return
      const sheet = target.closest('.sheet')
      const lenis = sheet ? Lenis.get(sheet) : null
      if (lenis) lenis.scrollTo(target)
      else target.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' })
    }
    window.addEventListener('wi:open', onOpen)
    return () => window.removeEventListener('wi:open', onOpen)
  }, [])

  return (
    <section ref={root} id="what" className="wi" aria-labelledby="wi-heading">
      <span className="wi-kicker">what I do</span>
      <h2 id="wi-heading" className="wi-h2">
        <span className="wi-w"><span>Three</span></span>{' '}
        <span className="wi-w"><span>workbenches,</span></span>{' '}
        <span className="wi-uw">
          <span className="wi-w"><span className="font-hand">one maker.</span></span>
          <svg className="wi-dd-u" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d={PATHS.underline} fill="none" stroke="#f2c94c" strokeWidth={3} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </span>
        <Doodle wiggle className="wi-h-spark" d={PATHS.spark} style={{ right: '.1em', top: '-.05em', width: '.62em', height: '.62em' }} />
        <Doodle wiggle className="wi-h-spark" d={PATHS.star} style={{ right: '.75em', top: '.85em', width: '.34em', height: '.34em' }} />
      </h2>

      <div className="wi-slabs" onKeyDown={onKeyDown}>
        {SLABS.map((s, i) => (
          <Slab key={s.id} {...s} index={i} active={active === i} ready={ready} onSelect={() => setActive(i)} />
        ))}
      </div>
    </section>
  )
}