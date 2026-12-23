import { useLayoutEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@/styles/about.css'
import { Roll, Scribble, Words } from '@/components/about/Kinetic'
import { Bounce, Boom, Cheap, CodeTag, Counter, Create, Decode, Depth, FillWord, Flip, Focus, Glitch, Highlight, LevelUp, Pop, Simple, Space, Split, Typewriter, Wavy } from '@/components/about/Fx'
import { Marquee } from '@/components/Marquee'

const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** wraps an effect so the paragraph's reading fade and the effect's own animation never fight over one element */
const W = ({ children }: { children: ReactNode }) => <span className="ax-w">{children}</span>

const STOPS = [
  { x: 2, y: 75, title: 'Studied IT', where: 'Takoradi Technical University' },
  { x: 62, y: 55, title: 'Shipped real interfaces', where: 'AmaliTech' },
  { x: 98, y: 45, title: 'Taught code and design', where: 'IPMC and the Kids Seminar Program' },
]
const spark = 'M20 3 C21 14 26 19 37 20 C26 21 21 26 20 37 C19 26 14 21 3 20 C14 19 19 14 20 3'
const star = 'M20 4 L24.5 15 L36 15.5 L27 22.5 L30 34 L20 27.5 L10 34 L13 22.5 L4 15.5 L15.5 15 Z'
const aster = 'M15 3 L15 27 M4 9 L26 21 M26 9 L4 21'

/**
 * About, told in eight beats. Every word that carries meaning gets the text effect that acts out that meaning:
 *   live -> Wavy            don't -> Glitch          Neither do I -> Boom (and it breaks out of the lane)
 *   3 years -> Counter      full-stack -> Depth      React, Angular, Node -> Decode
 *   Software -> CodeTag     Design -> Fill           Games -> Bounce
 *   person -> Focus         earn -> Simple underline Subtract -> Cheap (struck out)
 *   trustworthy -> Highlight   seam -> Split reveal  the short version -> Level up
 *   works -> Pop            doesn't -> Glitch        DNA-Studios -> Create
 *   anywhere -> Space       remote / hybrid / on-site -> Flip      hello, world -> Typewriter
 * Plus the rolling word, the racetrack ribbon and the crossing bands.
 */
export function About() {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReduced()) return
    gsap.registerPlugin(ScrollTrigger)
    const scroller = (el.closest('.sheet') as HTMLElement | null) ?? undefined
    const all = <T extends Element>(sel: string) => gsap.utils.toArray<T>(sel, el)

    const ctx = gsap.context(() => {
      const near = (pos: string) => `clamp(${pos})` // keeps an END (or a one-shot start) reachable at the very end of the scroll range

      // every paragraph: words rise and brighten one by one as you read (do not clamp the START of a scrubbed range)
      all<HTMLElement>('[data-ax="words"]').forEach((p) =>
        gsap.fromTo(p.querySelectorAll(':scope > .ax-w'), { opacity: 0.16, y: '0.25em' }, {
          opacity: 1, y: 0, ease: 'none', stagger: { each: 0.08 },
          scrollTrigger: { trigger: p, scroller, start: 'top 92%', end: near('top 50%'), scrub: true },
        }),
      )

      // the rolling word steps through its list while beat 1 scrolls away; its box width follows the current word
      const roll = el.querySelector<HTMLElement>('.ax-roll')
      const list = el.querySelector<HTMLElement>('.ax-roll-list')
      if (roll && list) {
        const items = [...list.children] as HTMLElement[]
        const step = (p: number) => Math.min(3, Math.floor(p * 4)) // GSAP's steps(3) makes 4 jumps
        const fit = (p: number) => { const w = items[step(p)].getBoundingClientRect().width; if (w > 0) roll.style.width = `${w}px` }
        gsap.to(list, { yPercent: -75, ease: 'steps(3)', scrollTrigger: { trigger: '.ax-b1', scroller, start: 'top 12%', end: 'bottom 25%', scrub: 0.3, onRefresh: (s) => fit(s.progress), onUpdate: (s) => fit(s.progress) } })
      }

      // hand-drawn rings (Accra)
      all<SVGElement>('[data-ax="sc"]').forEach((svg) =>
        gsap.fromTo(svg, { clipPath: 'inset(-60% 100% -60% -6%)' }, { clipPath: 'inset(-60% -6% -60% -6%)', duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: svg.parentElement, scroller, start: near('top 75%'), toggleActions: 'play none none reverse' } }),
      )

      // beat 2: "Neither do I." drops down and breaks out across the bottom of the lane
      const pop = el.querySelector<HTMLElement>('.ax-pop')
      const lane = el.querySelector<HTMLElement>('.ax-b2')
      if (pop && lane) {
        const drop = () => Math.max(0, lane.getBoundingClientRect().bottom - pop.getBoundingClientRect().bottom - 44 * 0.05 + Number(gsap.getProperty(pop, 'y')))
        gsap.to(pop, { y: drop, ease: 'none', scrollTrigger: { trigger: lane, scroller, start: 'top 60%', end: 'bottom 55%', scrub: true, invalidateOnRefresh: true } })
      }

      // the short version: the path draws and each stop pops just as the line reaches it
      const trailPath = el.querySelector<SVGPathElement>('.ax-trail path')
      const stops = all<HTMLElement>('.ax-stop')
      if (trailPath) {
        const total = trailPath.getTotalLength()
        const frac = STOPS.map((s) => { let best = 0, bestD = Infinity; for (let i = 0; i <= 400; i++) { const pt = trailPath.getPointAtLength((i / 400) * total); const d = Math.hypot(pt.x - s.x * 10, pt.y - s.y * 2); if (d < bestD) { bestD = d; best = i / 400 } } return best })
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.ax-trail', scroller, start: 'top 82%', end: near('bottom 50%'), scrub: 0.6 } })
        tl.fromTo(trailPath, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 1, ease: 'none' }, 0)
        stops.forEach((st, i) => {
          const at = Math.max(0, frac[i] - 0.02)
          tl.fromTo(st.querySelector('i'), { scale: 0 }, { scale: 1, duration: 0.1, ease: 'back.out(3)' }, at)
          tl.fromTo(st.querySelector('div'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.12 }, at + 0.03)
        })
      }

      // decoration drifts at its own speed (parallax)
      all<HTMLElement>('[data-speed]').forEach((d) => gsap.to(d, { y: () => -Number(d.dataset.speed) * 260, ease: 'none', scrollTrigger: { trigger: el, scroller, start: 'top top', end: 'bottom bottom', scrub: true } }))
    }, el)

    // recalibrate when fonts load and whenever the page changes size (e.g. the tab goes from hidden to visible)
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh).catch(() => {})
    let t = 0
    const ro = new ResizeObserver(() => { window.clearTimeout(t); t = window.setTimeout(refresh, 120) })
    ro.observe(el)
    return () => { ro.disconnect(); window.clearTimeout(t); ctx.revert() }
  }, [])

  return (
    <section id="about" className="pg on">
      <div ref={root} className="ax">
        {[
          { d: spark, s: 0.35, style: { right: '3%', top: '7%', width: '3rem' } },
          { d: star, s: 0.6, style: { right: '2.5%', top: '33%', width: '2.2rem' } },
          { d: aster, s: 0.45, style: { right: '3%', top: '58%', width: '2.4rem' } },
          { d: spark, s: 0.8, style: { right: '5%', top: '82%', width: '2.8rem' } },
        ].map((x, i) => (
          <span key={i} className="ax-deco" data-speed={x.s} style={x.style} aria-hidden="true">
            <svg viewBox="0 0 40 40"><path d={x.d} /></svg>
          </span>
        ))}

        {/* 1. who, in one sentence */}
        <div className="ax-beat ax-b1">
          <p className="ax-kicker"><Typewriter text="hello, world." /></p>
          <p className="ax-big" data-ax="words">
            <Words text="I make" />{' '}
            <Roll items={['software', 'interfaces', 'worlds']} />{' '}
            <Words text="for people who have to" />{' '}
            <W><Wavy text="live" /></W>{' '}
            <Words text="with the result." />
          </p>
        </div>

        {/* 2. the lane: a racetrack ribbon, and the second line leaves it */}
        <div className="ax-beat ax-b2">
          <Marquee shape="frame" stock="#f2c94c" ink="#2a1620" text="Code + Design + Games" sep="+" thickness={44} inset={0} radius={64} speed={55} />
          <div className="ax-lane">
            <p className="ax-big" data-ax="words">
              <Words text="Most problems" />{' '}
              <W><Glitch text="don’t">don’t</Glitch></W>{' '}
              <Words text="stay in one lane." />
            </p>
            <span className="ax-pop"><Boom>Neither do I.</Boom></span>
          </div>
        </div>

        {/* 3. what I do, and for how long */}
        <div className="ax-beat ax-b3">
          <p className="ax-mid" data-ax="words">
            <W><Counter to={3} label="years" /></W>{' '}
            <Words text="of" />{' '}
            <W><Depth>full-stack</Depth></W>{' '}
            <Words text="work in" />{' '}
            <W><Decode text="React, Angular and Node" /></W>
            <Words text=", with design and game prototypes on the side." />
          </p>
          <ul className="ax-practices">
            <li className="ax-prac">
              <span className="ax-idx">01</span>
              <span className="ax-word"><CodeTag>Software</CodeTag></span>
              <p className="ax-pnote">Full-stack apps, tidy APIs, and screens people can use without thinking about them.</p>
            </li>
            <li className="ax-prac">
              <span className="ax-idx">02</span>
              <span className="ax-word"><FillWord>Design</FillWord></span>
              <p className="ax-pnote">Logos and brand identities that look right on paper and on a phone.</p>
            </li>
            <li className="ax-prac">
              <span className="ax-idx">03</span>
              <span className="ax-word"><Bounce text="Games" /></span>
              <p className="ax-pnote">Small worlds built in Godot. More fun than profitable, and I’m fine with that.</p>
            </li>
          </ul>
        </div>

        {/* 4. how I start */}
        <div className="ax-beat ax-b4">
          <p className="ax-big" data-ax="words">
            <Words text="I start with the" />{' '}
            <W><Focus>person</Focus></W>{' '}
            <Words text="using the thing. Then the tool has to" />{' '}
            <W><Simple>earn</Simple></W>{' '}
            <Words text="its place." />
          </p>
        </div>

        {/* 5. the rules I work by */}
        <div className="ax-beat ax-b5">
          <ul className="ax-creed">
            <li className="ax-line">
              <p className="ax-big"><Cheap>Subtract</Cheap> first.</p>
              <span className="ax-gloss">Cut before you add.</span>
            </li>
            <li className="ax-line">
              <p className="ax-big">Make the moment <Highlight>trustworthy</Highlight>.</p>
              <span className="ax-gloss">A button should do what it says.</span>
            </li>
            <li className="ax-line">
              <p className="ax-big">Own the <Split text="seam." /></p>
              <span className="ax-gloss">The gap between design and code is mine to close.</span>
            </li>
          </ul>
        </div>

        {/* 6. where I have been */}
        <div className="ax-beat ax-b6">
          <p className="ax-kicker"><LevelUp text="the short version" /></p>
          <div className="ax-trail">
            <svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path pathLength={100} d="M20 150 C150 40 250 40 340 110 S520 190 620 110 S820 30 980 90" />
            </svg>
            {STOPS.map((s) => (
              <div key={s.title} className="ax-stop" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
                <i />
                <div><b>{s.title}</b>{s.where}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 7. what I believe */}
        <div className="ax-beat ax-b7 ax-quote">
          <p className="ax-big" data-ax="words">
            <Words text="I’d rather ship" />{' '}
            <span className="ax-w ax-little">a little</span>{' '}
            <Words text="that" />{' '}
            <W><Pop>works</Pop></W>{' '}
            <Words text="than" />{' '}
            <span className="ax-w ax-lot">a lot</span>{' '}
            <Words text="that" />{' '}
            <W><Glitch text="doesn’t.">doesn’t.</Glitch></W>
          </p>
        </div>

        <div className="ax-cross" aria-hidden="true">
          <Marquee stock="#2a1620" ink="#fffaf0" text="Remote + Hybrid + On-site" angle={-5} at="49%" size="3.4rem" speed={60} />
          <Marquee stock="#f2c94c" ink="#2a1620" text="Anyone + Anywhere" angle={4} at="51%" size="3.4rem" speed={70} direction={-1} z={2} />
        </div>

        {/* 8. where I am now */}
        <div className="ax-beat ax-b8">
          <p className="ax-mid" data-ax="words">
            <Words text="These days I work independently through" />{' '}
            <W><Create>DNA-Studios</Create></W>
            <Words text=". I’m in" />{' '}
            <Scribble kind="circle">Accra</Scribble>
            <Words text=", and I’ll work with" />{' '}
            <W><Space text="anyone, anywhere" /></W>
            <Words text=". Happy to work" />{' '}
            <W><Flip items={['remote', 'hybrid', 'on-site']} /></W>
            <Words text="." />
          </p>
        </div>
      </div>
    </section>
  )
}