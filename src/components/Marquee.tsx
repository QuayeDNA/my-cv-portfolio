import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from 'react'
import '@/styles/marquee.css'
import { subscribe } from '@/components/core/engine'
import { HANDHELD_QUERY, useMedia } from '@/hooks/motion'

export type MarqueeProps = {
  /** band colour (was --ms) */
  stock: string
  /** text colour (was --mc) */
  ink: string
  text: string
  /** what goes between repeats, default "+" */
  sep?: string
  /** 'line' (default): a straight band, any angle. 'frame': a ribbon running round the whole container. 'path': a ribbon along your own SVG path. */
  shape?: 'line' | 'frame' | 'path'
  /** px per second */
  speed?: number
  /** 1 = forward (left for lines, clockwise for frames), -1 = reverse */
  direction?: 1 | -1
  /** 'boost': faster while you scroll. 'flip': also reverses when you scroll up. false: constant. */
  reactive?: false | 'boost' | 'flip'
  z?: number
  className?: string
  style?: CSSProperties
  // line
  /** degrees, any value (90 = vertical) */
  angle?: number
  /** where the band crosses the container: any CSS length or %, measured down from the top (default 50%) */
  at?: string
  /** band thickness (CSS length, default 3.2rem) */
  size?: string
  // frame + path
  /** ribbon thickness in px (viewBox units for 'path') */
  thickness?: number
  /** frame: gap between the container edge and the ribbon (px) */
  inset?: number
  /** frame: corner radius of the ribbon's centre line (px) */
  radius?: number
  /** path: the SVG path data and its viewBox, e.g. d="M0 300 C300 0 600 600 1200 300" viewBox="0 0 1200 600" */
  d?: string
  viewBox?: string
}

const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const mod = (a: number, p: number) => ((a % p) + p) % p

/** Drives `apply(offset)` every frame while the band is on screen. Reduced motion: one static frame. */
function useMotion(host: RefObject<Element | null>, speed: number, direction: 1 | -1, reactive: MarqueeProps['reactive'], apply: (offset: number) => void, animate = true) {
  const applyRef = useRef(apply)
  applyRef.current = apply
  useEffect(() => {
    const el = host.current
    if (!el) return
    applyRef.current(0)
    if (prefersReduced() || !animate) return
    let off = 0
    let unsub: (() => void) | null = null
    const run = () => {
      if (unsub) return
      unsub = subscribe((dt, boost, sdir) => {
        const mult = reactive ? 1 + boost : 1
        const d = direction * (reactive === 'flip' ? sdir : 1)
        off += d * speed * mult * dt
        applyRef.current(off)
      })
    }
    const stop = () => { unsub?.(); unsub = null }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? run() : stop()), { rootMargin: '200px' })
    io.observe(el)
    return () => { io.disconnect(); stop() }
  }, [host, speed, direction, reactive, animate])
}

function LineBand({ stock, ink, text, sep = '+', angle = 0, at = '50%', size = '3.2rem', speed = 70, direction = 1, reactive = 'boost', z = 1, className, style }: MarqueeProps) {
  const host = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(8)
  const half = useRef(1)

  // how many repeats fill the band (two identical halves make the loop seamless)
  useLayoutEffect(() => {
    const t = track.current
    const h = host.current
    if (!t || !h) return
    const measure = () => {
      const a = t.children[0] as HTMLElement | undefined
      const b = t.children[1] as HTMLElement | undefined
      const unit = (a?.offsetWidth ?? 0) + (b?.offsetWidth ?? 0)
      if (unit > 0) setCount(Math.ceil(h.offsetWidth / unit) + 1)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(h)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => ro.disconnect()
  }, [text, sep, size])
  useLayoutEffect(() => { half.current = (track.current?.scrollWidth ?? 2) / 2 }, [count, text, sep])

  useMotion(host, speed, direction, reactive, (off) => {
    if (track.current) track.current.style.transform = `translate3d(${-mod(off, half.current || 1)}px,0,0)`
  })

  const items = Array.from({ length: count * 2 }, (_, i) => (
    <Fragment key={i}>
      <span className="mqx-t">{text}</span>
      <span className="mqx-sep">{sep}</span>
    </Fragment>
  ))
  return (
    <div ref={host} className={`mqx mqx--line ${className ?? ''}`} aria-hidden="true"
      style={{ '--ms': stock, '--mc': ink, '--a': `${angle}deg`, '--at': at, '--h': size, '--z': z, ...style } as CSSProperties}>
      <div ref={track} className="mqx-track">{items}</div>
    </div>
  )
}

/** Text on a path (a rounded rectangle for 'frame', your own curve for 'path'), over a thick stroke that forms the band. */
function PathBand({ stock, ink, text, sep = '+', shape, inset = 0, radius = 56, thickness = 44, d, viewBox, speed = 55, direction = 1, reactive = 'boost', z = 1, className, style }: MarqueeProps) {
  const host = useRef<HTMLDivElement>(null)
  const guide = useRef<SVGPathElement>(null)
  const probe = useRef<SVGTextElement>(null)
  const tp = useRef<SVGTextPathElement>(null)
  const pid = `mqx-${useId().replace(/[^a-z0-9]/gi, '')}`
  const [box, setBox] = useState({ w: 0, h: 0 })
  const [fit, setFit] = useState({ unit: 0, n: 4 })
  const unitRef = useRef(1)
  // Moving SVG text along a path forces a text layout every frame. On phones/tablets the ribbon
  // stays as a still frame; straight line bands still ride the shared transform loop.
  const handheld = useMedia(HANDHELD_QUERY)

  useLayoutEffect(() => {
    const h = host.current
    if (!h) return
    const m = () => setBox({ w: h.clientWidth, h: h.clientHeight })
    m()
    const ro = new ResizeObserver(m)
    ro.observe(h)
    return () => ro.disconnect()
  }, [])

  const t = thickness
  const x = inset + t / 2
  const w = Math.max(0, box.w - 2 * x)
  const hh = Math.max(0, box.h - 2 * x)
  const r = Math.min(radius, w / 2, hh / 2)
  const pathD = shape === 'path'
    ? (d ?? '')
    : `M${x + r} ${x}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${x + r}V${x + hh - r}A${r} ${r} 0 0 1 ${x + w - r} ${x + hh}H${x + r}A${r} ${r} 0 0 1 ${x} ${x + hh - r}V${x + r}A${r} ${r} 0 0 1 ${x + r} ${x}Z`
  const vb = shape === 'path' ? (viewBox ?? `0 0 ${box.w} ${box.h}`) : `0 0 ${box.w} ${box.h}`
  const fontSize = t * 0.46
  const unitStr = `${text.toUpperCase()}\u00A0\u00A0${sep}\u00A0\u00A0`

  // measure one repeat and the path length, then work out how many repeats cover the path
  useLayoutEffect(() => {
    const g = guide.current
    const p = probe.current
    if (!g || !p || !pathD || !box.w) return
    const measure = () => {
      const unit = p.getComputedTextLength()
      const len = g.getTotalLength()
      if (unit > 0 && len > 0) { unitRef.current = unit; setFit({ unit, n: Math.ceil(len / unit) + 2 }) }
    }
    measure()
    document.fonts?.ready.then(measure).catch(() => {})
  }, [pathD, box.w, box.h, text, sep, fontSize])

  useMotion(host, speed, direction, reactive, (off) => {
    // text starts one repeat early and slides forward, so the loop point is invisible
    tp.current?.setAttribute('startOffset', String(-unitRef.current + mod(off, unitRef.current)))
  }, !handheld)

  return (
    <div ref={host} className={`mqx mqx--path ${className ?? ''}`} aria-hidden="true" style={{ '--z': z, ...style } as CSSProperties}>
      <svg className="mqx-svg" viewBox={vb} preserveAspectRatio={shape === 'path' ? 'xMidYMid slice' : 'none'} focusable="false">
        <path d={pathD} fill="none" stroke={stock} strokeWidth={t} strokeLinejoin="round" strokeLinecap="round" />
        <path id={pid} ref={guide} d={pathD} fill="none" stroke="none" />
        <text ref={probe} className="mqx-probe" fontSize={fontSize}>{unitStr}</text>
        <text className="mqx-text" fontSize={fontSize} dy={fontSize * 0.36} fill={ink}>
          <textPath ref={tp} href={`#${pid}`} startOffset={-fit.unit}>{unitStr.repeat(fit.n)}</textPath>
        </text>
      </svg>
    </div>
  )
}

export function Marquee(props: MarqueeProps) {
  return props.shape === 'frame' || props.shape === 'path' ? <PathBand {...props} /> : <LineBand {...props} />
}