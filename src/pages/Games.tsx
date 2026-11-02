import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

const random = (min: number, max: number) => min + Math.random() * (max - min)

function Irregular() {
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([])
  const jitter = useCallback(() => {
    lettersRef.current.forEach((letter) => {
      if (!letter) return
      letter.style.transform = `translateY(${random(-0.12, 0.12).toFixed(3)}em) rotate(${random(-9, 9).toFixed(2)}deg) scale(${random(0.82, 1.18).toFixed(3)})`
    })
  }, [])

  useEffect(() => {
    jitter()
  }, [jitter])

  return (
    <div
      className="g a irr"
      style={{ '--i': 0 } as CSSProperties}
      tabIndex={0}
      onMouseEnter={jitter}
      onFocus={jitter}
    >
      <h2 className="big" id="irr">
        {Array.from('IRREGULAR').map((char, index) => (
          <span
            key={index}
            ref={(node) => {
              lettersRef.current[index] = node
            }}
            className="l"
          >
            {char}
          </span>
        ))}
      </h2>
      <p className="sm">A metroidvania where identity is your weapon. In design.</p>
    </div>
  )
}

export function Games() {
  const [uiStyle, setUiStyle] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setUiStyle((current) => (current + 1) % 6)
    }, 1100)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="games" className="pg on">
      <div className="gm">
        <Irregular />

        <div className="g b" style={{ '--i': 1 } as CSSProperties} tabIndex={0}>
          <h2 className="big abo">Abɔde</h2>
          <p className="sm">
            <span className="rd">
              A retired colonel, a collapsed country, two children somewhere in the wreckage.
            </span>{' '}
            In design.
          </p>
        </div>

        <div className="g c" style={{ '--i': 2 } as CSSProperties}>
          <h2 className="big gi">Gold &amp; Iron</h2>
          <p className="sm">Colonial Gold Coast. A warrior. A legacy. In design.</p>
        </div>

        <div className="g e2" style={{ '--i': 3 } as CSSProperties}>
          <h2 id="ui" className={`big ui u${uiStyle}`}>
            Game UI showcase
          </h2>
          <p className="sm">Six visual languages, one data set. Building.</p>
        </div>

        <div className="g h" style={{ '--i': 4 } as CSSProperties}>
          <h2 className="big hub">GameHub Mobile</h2>
          <p className="sm">A mobile-first web games portal. Shipped.</p>
        </div>
      </div>
    </section>
  )
}
