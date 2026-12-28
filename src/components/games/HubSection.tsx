import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GAMES_COPY } from '@/data/games'
import { prefersReduced } from '@/hooks/motion'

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

export function HubSection() {
  const rootRef = useRef<HTMLElement | null>(null)
  const hub = GAMES_COPY.hub

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReduced()) return

    gsap.registerPlugin(ScrollTrigger)

    const scroller = root.closest<HTMLElement>('.sheet') ?? undefined
    const paths = Array.from(root.querySelectorAll<SVGPathElement>('[data-draw]'))
    let alive = true

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          scroller,
          start: 'top 78%',
          toggleActions: 'play none none none',
        },
      })

      paths.forEach((path, index) => {
        const length = path.getTotalLength()
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
        tl.to(path, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out' }, index * 0.08)
      })
    }, root)

    const refresh = () => {
      if (alive) ScrollTrigger.refresh()
    }
    const frame = requestAnimationFrame(refresh)
    document.fonts.ready.then(refresh).catch(() => {})

    let timer = 0
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(refresh, 120)
    })
    observer.observe(root)

    return () => {
      alive = false
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
      observer.disconnect()
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={rootRef}
      aria-labelledby="hub-title"
      className="mt-20 border-t border-bone/20 pt-10 sm:mt-28 sm:pt-14"
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12">
        <div className="min-w-0">
          <h2
            id="hub-title"
            className="text-balance font-display text-3xl font-bold tracking-[-0.03em] text-bone sm:text-4xl"
          >
            {hub.title}
          </h2>
          <p className="mt-3 max-w-[32rem] text-[0.975rem] leading-[1.65] text-bone/80">
            {hub.body}
          </p>

          {hub.href && (
            <a
              href={hub.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${hub.ctaLabel} (opens in a new tab)`}
              className="group mt-5 inline-flex items-center gap-2 rounded-sm font-display text-[0.95rem] font-semibold text-[#f2c94c] outline-none focus-visible:ring-2 focus-visible:ring-[#f2c94c] focus-visible:ring-offset-4 focus-visible:ring-offset-ledger"
            >
              <span className="bg-linear-to-r from-[#f2c94c] to-[#f2c94c] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px] group-focus-visible:bg-[length:100%_2px] motion-reduce:transition-none">
                {hub.ctaLabel}
              </span>
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none">
                <Arrow />
              </span>
            </a>
          )}
        </div>

        <div className="min-w-0">
          <div
            role="img"
            aria-label={hub.diagramLabel}
            className="relative mx-auto flex h-64 w-full max-w-[34rem] items-center sm:h-72"
          >
            <div className="relative z-10 flex h-full shrink-0 flex-col justify-center gap-10">
              {[0, 1, 2].map((index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-bone/25 bg-[#12382f]/80">
                    {index === 0 ? (
                      <span className="size-3 rounded-[3px] bg-[#f2c94c]" />
                    ) : index === 1 ? (
                      <span className="size-3 rounded-full bg-bone/85" />
                    ) : (
                      <span className="size-3 rotate-45 rounded-[2px] bg-[#7fe3d4]/85" />
                    )}
                  </span>
                  <span className="hidden whitespace-nowrap font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-bone/60 sm:inline">
                    {hub.providerLabel}
                  </span>
                </div>
              ))}
            </div>

            <svg
              className="relative z-0 h-full min-w-4 flex-1"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#f2c94c" strokeOpacity=".7" strokeWidth="1.5" strokeLinecap="round">
                <path
                  data-draw
                  d="M0 22 C55 22 45 50 100 50"
                  vectorEffect="non-scaling-stroke"
                />
                <path data-draw d="M0 50 H100" vectorEffect="non-scaling-stroke" />
                <path
                  data-draw
                  d="M0 78 C55 78 45 50 100 50"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            </svg>

            <div className="relative z-10 grid size-20 shrink-0 place-items-center rounded-full border border-[#f2c94c]/80 bg-[#f2c94c] shadow-[0_0_0_10px_rgba(242,201,76,0.08)]">
              <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink">
                {hub.hubNodeLabel}
              </span>
            </div>

            <svg
              className="relative z-0 h-full min-w-4 flex-1"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                data-draw
                d="M0 50 H100"
                stroke="#f2c94c"
                strokeOpacity=".7"
                strokeWidth="1.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="relative z-10 shrink-0 rounded-[1.5rem] border-2 border-bone/65 bg-ink/35 p-1.5">
              <div className="flex h-[6.5rem] w-16 flex-col items-center justify-between rounded-[1.05rem] bg-bone/10 px-1 py-2">
                <span className="h-0.5 w-5 rounded-full bg-bone/35" />
                <span className="font-display text-sm font-bold lowercase tracking-[0.04em] text-[#f2c94c]">
                  {hub.phoneLabel}
                </span>
                <span className="size-1 rounded-full bg-bone/40" />
              </div>
            </div>
          </div>

          <p className="mx-auto mt-4 max-w-[34rem] text-xs leading-relaxed text-bone/55">
            {hub.smallPrint}
          </p>
        </div>
      </div>
    </section>
  )
}
