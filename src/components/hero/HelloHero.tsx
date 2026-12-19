import { useLayoutEffect, useRef, type MouseEvent, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@/styles/hero.css'
import { BrandReveal } from '@/components/brand/BrandReveal'

const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Line = { word: string; slab: 'software' | 'design' | 'game'; label: string; tone: 'amber' | 'pink' | 'green' }
// Each line maps to one slab in "What I do" (clicking opens it).
const LINES: Line[] = [
  { word: 'Code it.', slab: 'software', label: 'software development', tone: 'amber' },
  { word: 'Draw it.', slab: 'design', label: 'graphic design', tone: 'pink' },
  { word: 'Play it.', slab: 'game', label: 'game development', tone: 'green' },
]

/** Asks WhatIDo (which listens for this event) to open a slab and scroll to it. */
const open = (id: string) => (e: MouseEvent) => {
  e.preventDefault()
  window.dispatchEvent(new CustomEvent('wi:open', { detail: id }))
}

/**
 * Hello hero: greeting + your arrow + polaroid, with the tagline promoted to a three-line manifesto that
 * doubles as navigation. Layout is one CSS grid (hero.css); everything is sized in em from --hf.
 * `arrow` is your existing <ThatsMeArrow /> so its path and CSS stay where they are.
 */
export function HelloHero({ arrow, scroller, photoSrc = '/shots/dave.jpg' }: { arrow: ReactNode; scroller?: string | Element; photoSrc?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (prefersReduced()) return
    gsap.registerPlugin(ScrollTrigger)
    // Resolve the scroller outside gsap.context: its selector strings are scoped to `root`,
    // which is inside the sheet, so an ancestor selector like "#sheet" would not match there.
    const scrollerEl = typeof scroller === 'string' ? document.querySelector(scroller) : scroller
    const ctx = gsap.context(() => {
      gsap.set('.hr-rise', { autoAlpha: 0, y: 28 })
      gsap.set('.hr-line .hr-mask > span', { yPercent: 115 })
      gsap.set('.hr-photo', { autoAlpha: 0, y: -80, rotation: -10, scale: 0.94 })
      gsap.set('.hr-ghost', { autoAlpha: 0, rotation: -6 })
      gsap.set('.hr-tape', { scaleX: 0 })
      gsap.set('.hr-fade', { autoAlpha: 0, y: 14 })

      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .to('.hr-rise', { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.14 }, 0.1)
        // the arrow draws itself from 0.9s (CSS --arrow-delay) and lands about when the photo does
        .to('.hr-ghost', { autoAlpha: 1, rotation: 3, duration: 0.7 }, 1.35)
        .to('.hr-photo', { autoAlpha: 1, y: 0, rotation: 0, scale: 1, duration: 0.9, ease: 'back.out(1.5)' }, 1.4)
        .to('.hr-tape', { scaleX: 1, duration: 0.35, ease: 'power2.out' }, 2.15)
        .to('.hr-line .hr-mask > span', { yPercent: 0, duration: 0.9, stagger: 0.13, ease: 'power4.out' }, 1.9)
        .to('.hr-fade', { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12 }, 2.7)

      // the photo drifts a little slower than the text as the hero scrolls away
      gsap.to('.hr-photo-wrap', {
        yPercent: -5,
        ease: 'none',
        scrollTrigger: { trigger: root.current, scroller: scrollerEl, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [scroller])

  return (
    <div ref={root} className="hr">
      <div className="hr-bg" aria-hidden="true" />
      <div className="hr-brand">
        <BrandReveal markHeight="clamp(1.5rem, 2vw, 2rem)" />
      </div>
      <div className="hr-lock">
        <p className="hr-greet">
          <span className="hr-rise">Hi, I&rsquo;m</span>
          <span className="hr-rise hr-hand">Dave</span>
        </p>

        <div className="hr-arrow" aria-hidden="true">
          {arrow}
          <span className="hr-note">That&rsquo;s me</span>
        </div>

        <div className="hr-photo-wrap">
          <div className="hr-ghost" aria-hidden="true" />
          <figure className="hr-photo">
            <span className="hr-tape" aria-hidden="true" />
            <div className="hr-frame">
              <img src={photoSrc} alt="Portrait of David Quaye" draggable={false} />
            </div>
            <figcaption>David Quaye</figcaption>
          </figure>
        </div>

        <ol className="hr-mani">
          {LINES.map((l) => (
            <li key={l.slab} className="hr-line" data-tone={l.tone}>
              <a href="#what" aria-label={`${l.word} See my ${l.label}`} onClick={open(l.slab)}>
                <span className="hr-mask"><span>{l.word}</span></span>
              </a>
            </li>
          ))}
        </ol>

        <p className="hr-sub hr-fade">Software, graphics, and games &mdash; designed and built end to end.</p>
      </div>
    </div>
  )
}