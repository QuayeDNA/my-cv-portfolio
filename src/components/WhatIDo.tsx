import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import gsap from 'gsap'
import { GameArt } from './arts/gameArt'
import { DesignArt } from './arts/designArt'
import { SoftwareArt } from './arts/softwareArt'
import { Doodle, PATHS } from './arts/doodle'
import { MOBILE_QUERY, prefersReduced, useMedia } from '../hooks/motion'

const SLABS = [
  {
    key: 'game',
    num: '01',
    title: 'Game development',
    className: 'wi-slab--game',
    Art: GameArt,
    blurb: '2D worlds with real game feel: movement, systems and the little squash-and-stretch that makes it fun.',
    chips: ['2D vector art', 'Game feel', 'Level design'],
  },
  {
    key: 'design',
    num: '02',
    title: 'Graphic design',
    className: 'wi-slab--design',
    Art: DesignArt,
    blurb: 'Identities, layouts and type that hold together, from logo marks to the posters and rate cards around them.',
    chips: ['Brand identity', 'Layout & type', 'Print & social'],
  },
  {
    key: 'software',
    num: '03',
    title: 'Software development',
    className: 'wi-slab--software',
    Art: SoftwareArt,
    blurb: 'Interfaces and tools built end to end, with motion treated as part of the design rather than an afterthought.',
    chips: ['React & TypeScript', 'GSAP', 'Webflow'],
  },
] as const

export function WhatIDo() {
  const sectionRef = useRef<HTMLElement>(null)
  const activeRef = useRef(-1)
  const [active, setActive] = useState(0)
  const mobile = useMedia(MOBILE_QUERY)
  const mobileRef = useRef(mobile)

  useEffect(() => {
    mobileRef.current = mobile
  }, [mobile])

  const activate = useCallback((index: number, instant = false) => {
    if (index === activeRef.current) return
    activeRef.current = index
    setActive(index)
    const root = sectionRef.current
    if (!root) return

    const reduced = prefersReduced()
    const duration = instant || reduced ? 0 : 0.85
    const isMobile = mobileRef.current
    const slabs = Array.from(root.querySelectorAll<HTMLElement>('.wi-slab'))

    slabs.forEach((slab, i) => {
      const on = i === index
      slab.classList.toggle('is-on', on)
      const trigger = slab.querySelector<HTMLElement>('.wi-t-v')
      trigger?.setAttribute('aria-expanded', String(on))

      gsap.to(slab, {
        flexGrow: on ? (isMobile ? 5.2 : 3.4) : 1,
        duration,
        ease: 'power3.inOut',
        overwrite: 'auto',
      })

      const art = slab.querySelector<HTMLElement>('.wi-art')
      if (art) gsap.to(art, { opacity: on ? 1 : 0.45, duration: duration ? 0.6 : 0, overwrite: 'auto' })

      const chrome = [trigger, slab.querySelector<HTMLElement>('.wi-num')].filter(
        (node): node is HTMLElement => node !== null,
      )
      gsap.to(chrome, {
        autoAlpha: on ? (isMobile ? 1 : 0) : 1,
        duration: duration ? 0.3 : 0,
        delay: on ? 0 : duration * 0.45,
        overwrite: 'auto',
      })

      if (!on) return

      gsap.fromTo(
        slab.querySelectorAll<HTMLElement>('.wi-body h3, .wi-body p, .wi-chips li'),
        { y: 26, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: reduced ? 0 : 0.6,
          stagger: reduced ? 0 : 0.07,
          delay: reduced ? 0 : duration * 0.45,
          ease: 'power3.out',
          overwrite: 'auto',
        },
      )
      gsap.fromTo(
        slab.querySelectorAll<HTMLElement>('.wi-dd path'),
        { strokeDashoffset: 100 },
        {
          strokeDashoffset: 0,
          duration: reduced ? 0 : 0.8,
          stagger: reduced ? 0 : 0.08,
          delay: reduced ? 0 : duration * 0.5,
          ease: 'power2.out',
          overwrite: 'auto',
        },
      )
      gsap.fromTo(
        slab.querySelectorAll<HTMLElement>('.wi-dd-note'),
        { autoAlpha: 0, y: 8 },
        {
          autoAlpha: 1,
          y: 0,
          duration: reduced ? 0 : 0.5,
          stagger: reduced ? 0 : 0.15,
          delay: reduced ? 0 : duration * 0.7,
          ease: 'power3.out',
          overwrite: 'auto',
        },
      )
    })
  }, [])

  useLayoutEffect(() => {
    const root = sectionRef.current
    if (!root) return
    activeRef.current = -1

    const slabs = Array.from(root.querySelectorAll<HTMLElement>('.wi-slab'))
    const words = root.querySelectorAll<HTMLElement>('.wi-w > span')
    const kicker = root.querySelectorAll<HTMLElement>('.wi-kicker')
    const underline = root.querySelectorAll<SVGElement>('.wi-dd-u')
    const sparks = root.querySelectorAll<SVGPathElement>('.wi-h-spark path')

    gsap.set(slabs[0], { flexGrow: window.matchMedia(MOBILE_QUERY).matches ? 5.2 : 3.4 })

    if (prefersReduced()) {
      activate(0, true)
      return
    }

    gsap.set(slabs, { autoAlpha: 0, y: 70, clipPath: 'inset(16% 0% 0% 0% round 24px)' })
    gsap.set(words, { yPercent: 115 })
    gsap.set(kicker, { autoAlpha: 0, rotation: -8 })
    gsap.set(underline, { clipPath: 'inset(0 100% 0 0)' })
    gsap.set(sparks, { strokeDashoffset: 100 })

    let timeline: gsap.core.Timeline | undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        timeline = gsap.timeline()
        timeline
          .to(kicker, { autoAlpha: 1, rotation: -2, duration: 0.6, ease: 'back.out(2)' })
          .to(words, { yPercent: 0, duration: 0.9, stagger: 0.1, ease: 'power4.out' }, '<0.1')
          .to(
            slabs,
            {
              autoAlpha: 1,
              y: 0,
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              duration: 1,
              stagger: 0.13,
              ease: 'power3.out',
            },
            '<0.2',
          )
          .fromTo(
            underline,
            { clipPath: 'inset(0 100% 0 0)' },
            { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power2.out' },
            '-=0.55',
          )
          .to(sparks, { strokeDashoffset: 0, duration: 0.6, stagger: 0.2, ease: 'power2.out' }, '<0.1')
          .add(() => activate(0), '-=0.35')
      },
      { threshold: 0.12 },
    )

    observer.observe(root)
    return () => {
      observer.disconnect()
      timeline?.kill()
    }
    // The entrance runs once per mount; activate reads live values through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const root = sectionRef.current
    if (!root || activeRef.current < 0) return
    root.querySelectorAll<HTMLElement>('.wi-slab').forEach((slab, i) => {
      const on = i === activeRef.current
      if (on) gsap.to(slab, { flexGrow: mobile ? 5.2 : 3.4, duration: 0.4, ease: 'power3.inOut', overwrite: 'auto' })
      const chrome = [slab.querySelector<HTMLElement>('.wi-t-v'), slab.querySelector<HTMLElement>('.wi-num')].filter(
        (node): node is HTMLElement => node !== null,
      )
      gsap.to(chrome, { autoAlpha: on ? (mobile ? 1 : 0) : 1, duration: 0.3, overwrite: 'auto' })
    })
  }, [mobile])

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>, index: number) => {
    if (event.pointerType !== 'mouse' || index !== activeRef.current || prefersReduced()) return
    const slab = event.currentTarget
    const rect = slab.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    slab.querySelectorAll<HTMLElement>('[data-d]').forEach((node) => {
      const depth = Number(node.dataset.d)
      gsap.to(node, {
        xPercent: px * depth,
        yPercent: py * depth * 0.6,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    })
  }

  const onPointerLeave = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    event.currentTarget.querySelectorAll<HTMLElement>('[data-d]').forEach((node) => {
      gsap.to(node, { xPercent: 0, yPercent: 0, duration: 0.8, ease: 'power3.out' })
    })
  }

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const delta =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? -1
          : 0
    if (!delta) return
    event.preventDefault()
    const next = (activeRef.current + delta + SLABS.length) % SLABS.length
    activate(next)
    const trigger = sectionRef.current?.querySelectorAll<HTMLElement>('.wi-slab')[next]?.querySelector('button')
    window.requestAnimationFrame(() => trigger?.focus())
  }

  return (
    <section
      ref={sectionRef}
      className="wi mx-auto mt-[clamp(4.5rem,16vh,10rem)] w-full max-w-360 pb-[clamp(2rem,6vh,4rem)]"
      aria-labelledby="wi-title"
    >
      <span className="wi-kicker">what I do</span>
      <h2 id="wi-title" className="wi-h2">
        <span className="wi-w">
          <span>Three</span>
        </span>{' '}
        <span className="wi-w">
          <span>workbenches,</span>
        </span>{' '}
        <span className="wi-uw">
          <span className="wi-w">
            <span className="wi-hand">one maker.</span>
          </span>
          <svg className="wi-dd-u" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M3 9 C30 3 55 12 85 7 C115 2 150 12 197 6"
              fill="none"
              stroke="#f2c94c"
              strokeWidth={3}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </span>
        <Doodle
          d={PATHS.spark}
          wiggle
          className="wi-h-spark"
          style={{ right: '.1em', top: '-.05em', width: '.62em', height: '.62em' }}
        />
        <Doodle
          d={PATHS.star}
          wiggle
          className="wi-h-spark"
          style={{ right: '.75em', top: '.85em', width: '.34em', height: '.34em' }}
        />
      </h2>

      <div className="wi-slabs" onKeyDown={onKeyDown}>
        {SLABS.map((slab, index) => {
          const on = active === index
          const Art = slab.Art
          return (
            <article
              key={slab.key}
              className={`wi-slab ${slab.className}${on ? ' is-on' : ''}`}
              data-i={index}
              aria-label={slab.title}
              onClick={() => activate(index)}
              onPointerMove={(event) => onPointerMove(event, index)}
              onPointerLeave={onPointerLeave}
            >
              <span className="wi-num">{slab.num}</span>
              <button
                type="button"
                className="wi-t-v"
                aria-expanded={on}
                aria-controls={`wi-body-${slab.key}`}
                onClick={(event) => {
                  event.stopPropagation()
                  activate(index)
                }}
                onFocus={() => activate(index)}
              >
                {slab.title}
              </button>
              <Art live={on} />
              <div className="wi-body" id={`wi-body-${slab.key}`}>
                <h3>{slab.title}</h3>
                <p>{slab.blurb}</p>
                <ul className="wi-chips">
                  {slab.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
