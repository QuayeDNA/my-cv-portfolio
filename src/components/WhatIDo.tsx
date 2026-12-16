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
    const words = root.querySelectorAll<HTMLElement>('[data-wi="word"] > span')
    const kicker = root.querySelectorAll<HTMLElement>('[data-wi="kicker"]')
    const underline = root.querySelectorAll<SVGElement>('[data-wi="underline"]')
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
      className="mx-auto mt-[clamp(3rem,12vh,7rem)] w-full max-w-360 pb-[clamp(2rem,6vh,4rem)] font-display text-[clamp(1rem,1.2vw,1.1rem)]"
      aria-labelledby="wi-title"
    >
      <span data-wi="kicker" className="inline-block -rotate-2 font-hand text-[1.35em] opacity-95">
        what I do
      </span>
      <h2
        id="wi-title"
        className="relative mt-[0.15em] mb-[0.55em] pr-[1.2em] text-[clamp(2.1rem,5.4vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.02em]"
      >
        <span data-wi="word" className="inline-block overflow-hidden pb-[0.08em] align-top">
          <span className="inline-block">Three</span>
        </span>{' '}
        <span data-wi="word" className="inline-block overflow-hidden pb-[0.08em] align-top">
          <span className="inline-block">workbenches,</span>
        </span>{' '}
        <span className="relative inline-block">
          <span data-wi="word" className="inline-block overflow-hidden pb-[0.08em] align-top">
            <span className="inline-block font-hand text-[0.92em] font-normal">one maker.</span>
          </span>
          <svg
            data-wi="underline"
            className="absolute -bottom-[0.06em] left-0 h-[0.22em] w-full overflow-visible"
            viewBox="0 0 200 14"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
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

      <div className="flex h-[clamp(30rem,66vh,38rem)] gap-[clamp(0.5rem,1vw,0.9rem)] max-md:h-[42rem] max-md:flex-col" onKeyDown={onKeyDown}>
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
              <span className="wi-num absolute top-[5cqh] right-0 left-0 z-[3] text-center text-[clamp(1rem,3.2cqh,1.4rem)] font-semibold max-md:top-[1.1rem] max-md:left-[1.2rem] max-md:text-left max-md:[text-shadow:0_0_.45em_var(--bg),0_0_.9em_var(--bg)]">
                {slab.num}
              </span>
              <button
                type="button"
                className="wi-t-v absolute top-[14cqh] left-1/2 z-[3] -translate-x-1/2 cursor-pointer border-0 bg-transparent p-[0.2em] text-[clamp(1.4rem,5cqh,2.1rem)] font-semibold tracking-[-0.01em] whitespace-nowrap text-inherit [font-family:inherit] [writing-mode:vertical-rl] max-md:top-4 max-md:left-[3.2rem] max-md:translate-x-0 max-md:text-[1.35rem] max-md:[writing-mode:horizontal-tb] max-md:[text-shadow:0_0_.45em_var(--bg),0_0_.9em_var(--bg)]"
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
              <div
                className="wi-body absolute right-0 bottom-0 left-0 z-[2] min-w-[min(26rem,100cqw)] px-[clamp(1.1rem,2.4cqw,2rem)] pt-0 pb-[clamp(1.1rem,3cqh,1.8rem)]"
                id={`wi-body-${slab.key}`}
              >
                <h3 className="mt-0 mb-[0.25em] text-[clamp(1.9rem,5.6cqh,2.9rem)] leading-none font-semibold tracking-[-0.02em] max-md:hidden">
                  {slab.title}
                </h3>
                <p className="mt-0 mb-[0.9em] max-w-[34ch] leading-[1.4] opacity-[0.92]">{slab.blurb}</p>
                <ul className="wi-chips m-0 flex flex-wrap gap-[0.4rem] p-0">
                  {slab.chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border-[1.5px] border-current px-[0.8em] py-[0.32em] text-[0.8em]"
                    >
                      {chip}
                    </li>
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
