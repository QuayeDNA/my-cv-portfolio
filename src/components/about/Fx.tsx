import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { isHandheld } from '@/hooks/motion'
import '@/styles/fx.css'

/**
 * The 20 text effects, one component each. Every effect:
 *  - renders its FINAL state by default (no JS, reduced motion, SSR), then the effect sets up its start state before paint;
 *  - animates when it scrolls into view, inside the page's scroller (the closest `.sheet`);
 *  - never changes the paragraph's layout while animating (widths are reserved or only transforms are used).
 */
const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
type Setup = (el: HTMLElement, scroller: HTMLElement | undefined) => void

function useFx(ref: RefObject<HTMLElement | null>, setup: Setup) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReduced()) return
    gsap.registerPlugin(ScrollTrigger)
    const scroller = (el.closest('.sheet') as HTMLElement | null) ?? undefined
    const ctx = gsap.context(() => setup(el, scroller), el)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}
/** play once on enter (replays if you scroll back above it) */
const on = (el: Element, scroller: HTMLElement | undefined, start = 'top 85%', toggle = 'play none none reverse') => ({ trigger: el, scroller, start, toggleActions: toggle })
/** tied to scroll position */
const scrub = (el: Element, scroller: HTMLElement | undefined, start = 'top 88%', end = 'top 52%') => ({ trigger: el, scroller, start, end: `clamp(${end})`, scrub: true })

function Letters({ text }: { text: string }) {
  return (
    <>
      <span className="ax-sr">{text}</span>
      <span aria-hidden="true">
        {[...text].map((c, i) => (
          <span key={i} className="fx-ch" style={{ '--i': i } as React.CSSProperties}>{c === ' ' ? '\u00A0' : c}</span>
        ))}
      </span>
    </>
  )
}
const chars = (el: HTMLElement) => gsap.utils.toArray<HTMLElement>('.fx-ch', el)

/* 1 Hello, world|  typewriter with a blinking caret */
export function Typewriter({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    const node = el.querySelector('.fx-tt') as HTMLElement
    el.style.minWidth = `${el.getBoundingClientRect().width}px`
    node.textContent = ''
    const o = { n: 0 }
    gsap.to(o, { n: text.length, duration: Math.max(0.9, text.length * 0.08), ease: 'none', onUpdate: () => { node.textContent = text.slice(0, Math.round(o.n)) }, scrollTrigger: on(el, scroller, 'top 92%', 'play none none none') })
  })
  return <span ref={ref} className="fx fx-type" data-fx="typewriter"><span className="ax-sr">{text}</span><span className="fx-tt" aria-hidden="true">{text}</span><i className="fx-caret" aria-hidden="true" /></span>
}

/* 2 Simple  a clean underline that draws itself */
export function Simple({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => { gsap.fromTo(el, { '--u': 0 }, { '--u': 100, duration: 0.8, ease: 'power2.out', scrollTrigger: on(el, scroller) }) })
  return <span ref={ref} className="fx fx-simple" data-fx="simple">{children}</span>
}

/* 3 Focus  pulls into focus as it scrolls up */
export function Focus({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    const st = scrub(el, scroller, 'top 90%', 'top 58%')
    // a per-frame blur is too costly to paint on phones; opacity + scale still pull focus
    if (isHandheld()) { gsap.fromTo(el, { opacity: 0.35, scale: 1.06 }, { opacity: 1, scale: 1, ease: 'none', scrollTrigger: st }); return }
    gsap.fromTo(el, { filter: 'blur(14px)', opacity: 0.35, scale: 1.06 }, { filter: 'blur(0px)', opacity: 1, scale: 1, ease: 'none', scrollTrigger: st })
  })
  return <span ref={ref} className="fx fx-focus" data-fx="focus">{children}</span>
}

/* 4 SPACE  letters start bunched together and spread out */
export function Space({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    const ls = chars(el)
    gsap.fromTo(ls, { x: (_i: number, t: HTMLElement) => -(t.offsetLeft + t.offsetWidth / 2 - el.offsetWidth / 2) * 0.92, opacity: 0.3 }, { x: 0, opacity: 1, ease: 'power3.out', scrollTrigger: { ...scrub(el, scroller, 'top 90%', 'top 60%'), invalidateOnRefresh: true } })
  })
  return <span ref={ref} className="fx fx-space" data-fx="space"><Letters text={text} /></span>
}

/* 5 Highlight  a marker sweeps behind the word */
export function Highlight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => { gsap.fromTo(el, { '--p': 0 }, { '--p': 100, duration: 0.8, ease: 'power2.inOut', scrollTrigger: on(el, scroller, 'top 80%') }) })
  return <span ref={ref} className="fx fx-hl" data-fx="highlight">{children}</span>
}

/* 6 Make it pop.  a box pops in behind the word */
export function Pop({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => { gsap.fromTo(el, { '--s': 0 }, { '--s': 1, duration: 0.6, ease: 'back.out(2.4)', scrollTrigger: on(el, scroller, 'top 80%') }) })
  return <span ref={ref} className="fx fx-pop" data-fx="pop">{children}</span>
}

/* 7 10,000+  counts up (the small label sits underneath) */
export function Counter({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    const b = el.querySelector('b') as HTMLElement
    const o = { n: 0 }
    b.textContent = '0'
    gsap.to(o, { n: to, duration: 1.1, ease: 'power2.out', onUpdate: () => { b.textContent = String(Math.round(o.n)) }, scrollTrigger: on(el, scroller, 'top 88%', 'play none none none') })
  })
  return <span ref={ref} className="fx fx-count" data-fx="counter"><b aria-hidden="true">{to}</b><span className="ax-sr">{to}</span><small>{label}</small></span>
}

/* 8 DECODE  scrambles, then resolves left to right */
export function Decode({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    const node = el.querySelector('.fx-dc') as HTMLElement
    el.style.minWidth = `${el.getBoundingClientRect().width}px`
    const pool = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}#%&'
    const o = { p: 0 }
    const render = () => { const k = Math.floor(o.p * text.length); node.textContent = [...text].map((c, i) => (i < k || /[\s,.]/.test(c) ? c : pool[Math.floor(Math.random() * pool.length)])).join('') }
    render()
    gsap.to(o, { p: 1, duration: 1.1, ease: 'none', onUpdate: render, scrollTrigger: on(el, scroller, 'top 85%', 'play none none none') })
  })
  return <span ref={ref} className="fx fx-decode" data-fx="decode"><span className="ax-sr">{text}</span><span className="fx-dc" aria-hidden="true">{text}</span></span>
}

/* 9 GLITCH  jitters in short bursts while it is on screen (pure CSS once the class is on) */
export function Glitch({ children, text }: { children: ReactNode; text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => { ScrollTrigger.create({ trigger: el, scroller, start: 'top 95%', end: 'bottom 5%', onToggle: (s) => el.classList.toggle('is-on', s.isActive) }) })
  return <span ref={ref} className="fx fx-glitch" data-fx="glitch" data-text={text}>{children}</span>
}

/* 10 FLIP  flips between words like a departures board */
export function Flip({ items }: { items: string[] }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    const els = gsap.utils.toArray<HTMLElement>('.fx-fl', el)
    const handheld = isHandheld()
    let cur = 0
    gsap.set(els.slice(1), { opacity: 0, rotationX: 90 })
    // sizing the box to the visible word reflows every switch; on phones the grid keeps the widest word's width
    const fit = (i: number) => { if (!handheld) el.style.width = `${els[i].getBoundingClientRect().width}px` }
    fit(0)
    const step = () => {
      const nxt = (cur + 1) % els.length
      fit(nxt)
      gsap.timeline().to(els[cur], { rotationX: -90, opacity: 0, duration: 0.25, ease: 'power2.in' }).fromTo(els[nxt], { rotationX: 90, opacity: 0 }, { rotationX: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }, '>-0.05')
      cur = nxt
    }
    const call = gsap.delayedCall(1.8, function loop() { step(); call.restart(true) })
    call.pause()
    ScrollTrigger.create({ trigger: el, scroller, start: 'top 95%', end: 'bottom 5%', onToggle: (s) => (s.isActive ? call.restart(true) : call.pause()) })
  })
  return (
    <span ref={ref} className="fx fx-flip" data-fx="flip">
      <span className="ax-sr">{items.join(', ')}</span>
      <span className="fx-stack" aria-hidden="true">{items.map((t) => <b key={t} className="fx-fl">{t}</b>)}</span>
    </span>
  )
}

/* 11 Wavy text  letters ride a wave while on screen */
export function Wavy({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    const tw = gsap.fromTo(chars(el), { y: '0em' }, { y: '-0.14em', duration: 0.55, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.09, paused: true })
    ScrollTrigger.create({ trigger: el, scroller, start: 'top 95%', end: 'bottom 5%', onToggle: (s) => tw.paused(!s.isActive) })
  })
  return <span ref={ref} className="fx fx-wavy" data-fx="wavy"><Letters text={text} /></span>
}

/* 12 SPLIT REVEAL  the left and right halves slide together (one from above, one from below) and leave a stitched seam */
export function Split({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    const st = scrub(el, scroller, 'top 90%', 'top 58%')
    gsap.fromTo(el.querySelector('.fx-a'), { y: '-0.5em', x: '-0.04em' }, { y: '0em', x: '0em', ease: 'none', scrollTrigger: st })
    gsap.fromTo(el.querySelector('.fx-b'), { y: '0.5em', x: '0.04em' }, { y: '0em', x: '0em', ease: 'none', scrollTrigger: st })
  })
  return <span ref={ref} className="fx fx-split" data-fx="split"><span className="ax-sr">{text}</span><span className="fx-a" aria-hidden="true">{text}</span><span className="fx-b" aria-hidden="true">{text}</span></span>
}

/* 13 DEPTH  a stack of layers extrudes behind the word */
export function Depth({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    // the six-shadow extrusion repaints the glyphs every scroll frame; phones get one fixed shadow (fx.css)
    if (isHandheld()) return
    const o = { d: 0 }
    const paint = () => { el.style.textShadow = Array.from({ length: 6 }, (_, i) => `${((i + 1) * o.d * 0.0085).toFixed(4)}em ${((i + 1) * o.d * 0.0085).toFixed(4)}em 0 hsl(231 ${58 - i * 2}% ${52 - i * 3}%)`).join(',') }
    paint()
    gsap.to(o, { d: 1, ease: 'none', onUpdate: paint, scrollTrigger: scrub(el, scroller, 'top 88%', 'top 55%') })
  })
  return <span ref={ref} className="fx fx-depth" data-fx="depth">{children}</span>
}

/* 14 FILL  an outlined word fills with ink */
export function FillWord({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => { gsap.fromTo(el, { '--p': 0 }, { '--p': 100, ease: 'none', scrollTrigger: scrub(el, scroller, 'top 88%', 'top 45%') }) })
  return <span ref={ref} className="fx fx-fill" data-fx="fill">{children}</span>
}

/* 15 CODE  angle brackets slide in around the word */
export function CodeTag({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    const [l, r] = gsap.utils.toArray<HTMLElement>('.fx-br', el)
    gsap.fromTo(l, { x: '1.2em', opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'back.out(2)', scrollTrigger: on(el, scroller, 'top 82%') })
    gsap.fromTo(r, { x: '-1.2em', opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'back.out(2)', scrollTrigger: on(el, scroller, 'top 82%') })
  })
  return <span ref={ref} className="fx fx-code" data-fx="code"><i className="fx-br" aria-hidden="true">&lt;</i>{children}<i className="fx-br" aria-hidden="true">/&gt;</i></span>
}

/* 16 Bounce  letters drop in and bounce */
export function Bounce({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => { gsap.fromTo(chars(el), { y: '-1.3em', opacity: 0 }, { y: '0em', opacity: 1, duration: 0.9, ease: 'bounce.out', stagger: 0.07, scrollTrigger: on(el, scroller, 'top 82%') }) })
  return <span ref={ref} className="fx fx-bounce" data-fx="bounce"><Letters text={text} /></span>
}

/* 17 BOOM  bursts in with rays */
export function Boom({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => {
    const tl = gsap.timeline({ scrollTrigger: on(el, scroller, 'top 80%') })
    tl.fromTo(el, { scale: 0.2, autoAlpha: 0, rotation: -8 }, { scale: 1.22, autoAlpha: 1, rotation: -2, duration: 0.2, ease: 'power4.out' })
      .to(el, { scale: 1, duration: 0.6, ease: 'elastic.out(1,0.35)' })
      .fromTo(el.querySelectorAll('.fx-ray'), { scale: 0.3, opacity: 1 }, { scale: 1.7, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0 }, 0.1)
  })
  return (
    <span ref={ref} className="fx fx-boom" data-fx="boom">
      <svg className="fx-burst" viewBox="-50 -50 100 100" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => <path key={i} className="fx-ray" d="M0 -30 L0 -44" transform={`rotate(${i * 30})`} />)}
      </svg>
      {children}
    </span>
  )
}

/* 18 Cheap  struck through and dimmed (subtracted) */
export function Cheap({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => { gsap.fromTo(el, { '--s': 0, opacity: 1 }, { '--s': 100, opacity: 0.38, ease: 'none', scrollTrigger: scrub(el, scroller, 'top 70%', 'top 38%') }) })
  return <span ref={ref} className="fx fx-cheap" data-fx="cheap">{children}</span>
}

/* 19 Create  a wavy line is drawn under the word */
export function Create({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => { gsap.fromTo(el.querySelector('svg'), { clipPath: 'inset(-60% 100% -60% -4%)' }, { clipPath: 'inset(-60% -4% -60% -4%)', duration: 0.9, ease: 'power2.out', scrollTrigger: on(el, scroller, 'top 80%') }) })
  return (
    <span ref={ref} className="fx fx-create" data-fx="create">
      {children}
      <svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M2 8 Q8 1 14 8 T26 8 T38 8 T50 8 T62 8 T74 8 T86 8 T98 8" /></svg>
    </span>
  )
}

/* 20 LEVEL UP  letters climb a staircase (the stair is a permanent CSS offset; GSAP animates the climb on top) */
export function LevelUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useFx(ref, (el, scroller) => { gsap.fromTo(chars(el), { y: '0.7em', opacity: 0 }, { y: '0em', opacity: 1, duration: 0.6, ease: 'back.out(2.2)', stagger: 0.05, scrollTrigger: on(el, scroller, 'top 88%') }) })
  return <span ref={ref} className="fx fx-level" data-fx="levelup"><Letters text={text} /></span>
}