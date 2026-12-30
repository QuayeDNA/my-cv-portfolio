import { useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { CONTACT_ROUTES, EMAIL } from '@/data'

const LOCAL = 'quayedavid245'
const DOMAIN = '@gmail.com'

export function Contact() {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [hint, setHint] = useState('Prefer email? Write to me directly.')

  const setLetterRef = (index: number) => (node: HTMLSpanElement | null) => {
    letterRefs.current[index] = node
  }

  const liftLetters = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== 'mouse') return

    letterRefs.current.forEach((letter) => {
      if (!letter) return
      const rect = letter.getBoundingClientRect()
      const distance = Math.abs(rect.left + rect.width / 2 - event.clientX)
      const force = Math.max(0, 1 - distance / 180)
      letter.style.transform = `translateY(${(-force * 0.22).toFixed(3)}em) skewX(${(-force * 12).toFixed(2)}deg)`
      letter.style.fontWeight = String(Math.round(300 + force * 500))
    })
  }

  const resetLetters = () => {
    letterRefs.current.forEach((letter) => {
      if (!letter) return
      letter.style.transform = ''
      letter.style.fontWeight = ''
    })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setHint('Copied. Say something good.')
    } catch {
      setHint(`Copy it manually: ${EMAIL}`)
    }
  }

  return (
    <section id="contact" className="pg on">
      <div className="pg-shell contact-shell">
        <svg className="badge" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <path id="cp" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
          </defs>
          <text
            x="0"
            y="0"
            fontSize="15"
            fontWeight="700"
            fill="currentColor"
            fontFamily="Funnel Display"
          >
            <textPath href="#cp" textLength={498} lengthAdjust="spacing">
              Open to remote, hybrid, and on-site work • Accra, GMT •{' '}
            </textPath>
          </text>
        </svg>

        <h1 className="say" aria-label="Say hello.">
          <span>Say</span>
          <br />
          <span>hello.</span>
        </h1>

        <a
          id="mail"
          className="mail"
          href={`mailto:${EMAIL}`}
          aria-label={`Email David Quaye at ${EMAIL}`}
          onPointerMove={liftLetters}
          onPointerLeave={resetLetters}
          onBlur={resetLetters}
        >
          <span id="m1">
            {Array.from(LOCAL).map((char, index) => (
              <span key={index} ref={setLetterRef(index)} className="l">
                {char}
              </span>
            ))}
          </span>
          <span id="m2">
            {Array.from(DOMAIN).map((char, index) => (
              <span key={index} ref={setLetterRef(LOCAL.length + index)} className="l">
                {char}
              </span>
            ))}
          </span>
        </a>

        <div className="mail-actions">
          <button type="button" className="mail-copy" onClick={copyEmail}>
            Copy email address
          </button>
          <p className="hint" role="status" aria-live="polite">
            {hint}
          </p>
        </div>

        <ul className="routes">
          {CONTACT_ROUTES.filter((route) => route.label !== 'Write').map((route) => (
            <li key={route.label}>
              <a href={route.href} target="_blank" rel="noopener noreferrer">
                {route.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
