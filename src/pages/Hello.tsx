import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { HERO_VARIANTS } from '../data'
import { useNav } from '../lib/nav'

const SWAP_MS = 6400
const EXIT_MS = 360

function Letters({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((char, index) =>
        char === ' ' ? (
          <Fragment key={index}> </Fragment>
        ) : (
          <span
            key={index}
            className="l"
            style={{ '--i': index, '--r': text.length - 1 - index } as CSSProperties}
          >
            {char}
          </span>
        ),
      )}
    </>
  )
}

export function Hello() {
  const { navigateTo } = useNav()
  const [active, setActive] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const lampRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<number | null>(null)
  const timeoutRef = useRef<number | null>(null)
  const busyRef = useRef(false)
  const variant = HERO_VARIANTS[active]

  const swap = useCallback(() => {
    if (busyRef.current) return
    busyRef.current = true
    setLeaving(true)
    timeoutRef.current = window.setTimeout(() => {
      setActive((current) => (current + 1) % HERO_VARIANTS.length)
      setLeaving(false)
      busyRef.current = false
    }, EXIT_MS)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      intervalRef.current = window.setInterval(swap, SWAP_MS)
    }
    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current)
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current)
    }
  }, [swap])

  const advance = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    swap()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      intervalRef.current = window.setInterval(swap, SWAP_MS)
    }
  }

  const moveLamp = (event: ReactPointerEvent<HTMLElement>) => {
    const section = sectionRef.current
    const lamp = lampRef.current
    if (!section || !lamp) return
    const box = section.getBoundingClientRect()
    lamp.style.setProperty('--mx', `${event.clientX - box.left}px`)
    lamp.style.setProperty('--my', `${event.clientY - box.top}px`)
  }

  return (
    <section
      ref={sectionRef}
      id="hello"
      className="pg on"
      onPointerMove={moveLamp}
    >
      <div ref={lampRef} className="lamp" aria-hidden="true" />

      <p className="hi">
        Hello, I’m{' '}
        <span className="dv">
          Dave.
          <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 8 C 40 2, 95 12, 197 4" />
          </svg>
        </span>
      </p>

      <h1
        id="hero"
        className={`hero t${variant.style}${leaving ? ' go' : ''}`}
        title="Click to see the next one"
        onClick={advance}
      >
        <span className="sr-only">I build software, design interfaces, and make games.</span>
        <span key={`verb-${active}`} className="vb" aria-hidden="true">
          <Letters text={variant.verb} />
        </span>
        <span key={`noun-${active}`} className="nn" aria-hidden="true">
          {variant.style === 1 ? (
            <span className="pw">
              <Letters text={variant.noun} />
            </span>
          ) : (
            <Letters text={variant.noun} />
          )}
          {variant.style === 2 && <span className="ps">Press start</span>}
        </span>
      </h1>

      <p className="sub">
        Software developer, interface designer, and game maker in Accra, Ghana. Open to remote,
        hybrid, and on-site work.
      </p>
      <p className="cta">
        <button type="button" className="pill" onClick={() => navigateTo('work')}>
          See my work
        </button>
        <button type="button" className="lk" onClick={() => navigateTo('contact')}>
          Say hello
        </button>
      </p>
    </section>
  )
}
