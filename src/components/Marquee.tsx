import { useEffect, useRef, useState } from 'react'

type MarqueeProps = {
  stock: string
  ink: string
  text: string
  direction: 'left' | 'right'
}

const COPIES = 6

export function Marquee({ stock, ink, text, direction }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [duration, setDuration] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => {
      const half = track.scrollWidth / 2
      const speed = parseFloat(getComputedStyle(track).getPropertyValue('--marquee-speed')) || 70
      setDuration(half > 0 ? half / speed : 0)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    return () => observer.disconnect()
  }, [text])

  const isPaused = paused || reduced

  return (
    <div
      className="marquee no-print"
      data-direction={direction}
      style={{ backgroundColor: stock, color: ink }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <span className="sr-only">{text}</span>
      <div className="marquee-viewport" aria-hidden="true">
        <div
          ref={trackRef}
          className="marquee-track"
          style={{
            animationDuration: duration > 0 ? `${duration}s` : undefined,
            animationPlayState: isPaused ? 'paused' : 'running',
          }}
        >
          {[0, 1].map((half) => (
            <div className="marquee-half" key={half}>
              {Array.from({ length: COPIES }).map((_, index) => (
                <span className="marquee-item" key={index}>
                  <span className="marquee-dot" />
                  <span>{text}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      {!reduced && (
        <button
          type="button"
          className="marquee-toggle"
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      )}
    </div>
  )
}
