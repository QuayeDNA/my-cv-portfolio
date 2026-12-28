import { useLayoutEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import gsap from 'gsap'
import type { GameId, GameItem } from '@/data/games'
import { prefersReduced, useMedia } from '@/hooks/motion'
import { GAME_ART } from './art'
import { StatusChip } from './StatusChip'

type StageProps = {
  item: GameItem
  items: GameItem[]
  direction: number
  labelledBy: string
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
      <path
        d="M4 12 L12 4 M6 4 H12 V10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Stage({ item, items, direction, labelledBy }: StageProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLSpanElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const artRefs = useRef<Partial<Record<GameId, HTMLDivElement | null>>>({})
  const prevIdRef = useRef<GameId>(item.id)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const finePointer = useMedia('(hover: hover) and (pointer: fine)')

  useLayoutEffect(() => {
    const prevId = prevIdRef.current
    prevIdRef.current = item.id
    const root = rootRef.current

    tlRef.current?.kill()
    tlRef.current = null

    if (!root) return

    Object.values(artRefs.current).forEach((node) => {
      if (!node) return
      node.style.opacity = ''
      node.style.transform = ''
    })
    const allLayers = Array.from(root.querySelectorAll<HTMLElement>('[data-depth]'))
    gsap.killTweensOf(allLayers)
    allLayers.forEach((layer) => {
      gsap.set(layer, { clearProps: 'transform' })
    })

    if (prevId === item.id || prefersReduced()) return

    const outgoing = artRefs.current[prevId]
    const incoming = artRefs.current[item.id]
    if (!outgoing || !incoming) return

    outgoing.style.opacity = '1'

    const outLayers = Array.from(outgoing.querySelectorAll<HTMLElement>('[data-depth]'))
    const inLayers = Array.from(incoming.querySelectorAll<HTMLElement>('[data-depth]'))
    const detailNodes = detailsRef.current
      ? Array.from(detailsRef.current.querySelectorAll<HTMLElement>('[data-detail]'))
      : []

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        gsap.set([outgoing, incoming], { clearProps: 'opacity,transform' })
        gsap.set([...outLayers, ...inLayers], { clearProps: 'xPercent' })
        tlRef.current = null
      },
    })
    tlRef.current = tl

    tl.to(outgoing, { opacity: 0, xPercent: -direction * 6, duration: 0.5 }, 0)
    tl.fromTo(
      incoming,
      { opacity: 0, xPercent: direction * 6 },
      { opacity: 1, xPercent: 0, duration: 0.5 },
      0,
    )

    outLayers.forEach((layer) => {
      const depth = Number(layer.dataset.depth) || 1
      tl.to(layer, { xPercent: direction * depth * 2, duration: 0.5 }, 0)
    })
    inLayers.forEach((layer) => {
      const depth = Number(layer.dataset.depth) || 1
      tl.fromTo(
        layer,
        { xPercent: -direction * depth * 2 },
        { xPercent: 0, duration: 0.5 },
        0,
      )
    })

    if (titleRef.current) {
      tl.fromTo(titleRef.current, { yPercent: 110 }, { yPercent: 0, duration: 0.5 }, 0)
    }
    if (detailNodes.length) {
      tl.fromTo(
        detailNodes,
        { y: 14, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.05 },
        0.08,
      )
    }

    return () => {
      tl.kill()
      if (tlRef.current === tl) tlRef.current = null
    }
  }, [item.id, items, direction])

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!finePointer || prefersReduced() || event.pointerType === 'touch') return
    const node = artRefs.current[item.id]
    if (!node) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
    const py = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))

    node.querySelectorAll<HTMLElement>('[data-depth]').forEach((layer) => {
      const depth = Number(layer.dataset.depth) || 1
      gsap.to(layer, {
        x: px * depth * 2.4,
        y: py * depth * 1.8,
        duration: 0.65,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    })
  }

  const handlePointerLeave = () => {
    if (!finePointer || prefersReduced()) return
    const node = artRefs.current[item.id]
    if (!node) return
    node.querySelectorAll<HTMLElement>('[data-depth]').forEach((layer) => {
      gsap.to(layer, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: 'power2.out',
        overwrite: 'auto',
      })
    })
  }

  return (
    <div
      ref={rootRef}
      role="tabpanel"
      id="games-stage"
      aria-labelledby={labelledBy}
      tabIndex={0}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate h-[30rem] overflow-hidden rounded-3xl bg-ink outline-none @container focus-visible:ring-2 focus-visible:ring-[#f2c94c]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {items.map((artItem) => {
          const Art = GAME_ART[artItem.id]
          const active = artItem.id === item.id
          return (
            <div
              key={artItem.id}
              ref={(node) => {
                artRefs.current[artItem.id] = node
              }}
              className={`absolute inset-0 ${active ? 'opacity-100' : 'opacity-0'}`}
            >
              <Art />
            </div>
          )
        })}
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/5 @2xl:bg-linear-to-l @2xl:from-black/85 @2xl:via-black/30 @2xl:to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 grid h-full grid-cols-1 content-end p-5 sm:p-7 @2xl:grid-cols-[1.15fr_0.85fr] @2xl:content-center @2xl:items-center @2xl:p-10 @4xl:p-12">
        <div
          ref={detailsRef}
          className="flex min-w-0 flex-col items-start gap-4 @2xl:col-start-2 @4xl:gap-5"
        >
          <span data-detail className="block">
            <StatusChip status={item.status} />
          </span>

          <h2 className="-mb-[0.1em] overflow-hidden pb-[0.1em] font-display text-[clamp(2.5rem,7.2cqw,5rem)] font-bold leading-[0.92] tracking-[-0.045em] text-bone">
            <span ref={titleRef} className="block text-balance">
              {item.title}
            </span>
          </h2>

          <p
            data-detail
            className="max-w-[34rem] text-[0.975rem] leading-[1.6] text-bone/85 @4xl:text-lg"
          >
            {item.pitch}
          </p>

          <ul
            data-detail
            className="flex max-w-[34rem] flex-col gap-2 text-sm leading-snug text-bone/80"
          >
            {item.facts.map((fact) => {
              const colon = fact.indexOf(': ')
              const hasLabel = colon > 0
              const factLabel = hasLabel ? fact.slice(0, colon + 1) : ''
              const factValue = hasLabel ? fact.slice(colon + 2) : fact
              return (
                <li key={fact} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[0.42rem] size-1.5 shrink-0 rounded-full bg-[#f2c94c]"
                  />
                  <span>
                    {hasLabel && <span className="text-bone/55">{factLabel} </span>}
                    {factValue}
                  </span>
                </li>
              )
            })}
          </ul>

          {item.href && item.cta && (
            <a
              data-detail
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.cta} for ${item.title} (opens in a new tab)`}
              className="group mt-1 inline-flex items-center gap-2 rounded-sm font-display text-[0.95rem] font-semibold text-[#f2c94c] outline-none focus-visible:ring-2 focus-visible:ring-[#f2c94c] focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <span className="bg-linear-to-r from-[#f2c94c] to-[#f2c94c] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px] group-focus-visible:bg-[length:100%_2px] motion-reduce:transition-none">
                {item.cta}
              </span>
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">
                <Arrow />
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
