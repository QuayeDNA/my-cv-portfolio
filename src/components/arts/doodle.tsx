import type { CSSProperties, ReactNode } from 'react'

/** Hand-drawn paths (viewBox noted per path). Add new doodles here. */
export const PATHS = {
  spark: 'M20 3 C21 14 26 19 37 20 C26 21 21 26 20 37 C19 26 14 21 3 20 C14 19 19 14 20 3', // 0 0 40 40
  star: 'M20 4 L24.5 15 L36 15.5 L27 22.5 L30 34 L20 27.5 L10 34 L13 22.5 L4 15.5 L15.5 15 Z', // 0 0 40 40
  squiggle: 'M2 12 C7 2 11 22 17 12 C23 2 27 22 33 12 C39 2 43 22 49 12', // 0 0 52 24
  spiral: 'M20 20 C20 17 24 16 25 20 C26 25 17 27 15 20 C13 12 25 9 29 16 C33 25 21 33 12 27 C4 22 6 8 18 5', // 0 0 40 40
  aster: 'M15 3 L15 27 M4 9 L26 21 M26 9 L4 21', // 0 0 30 30
  scribble: 'M12 40 C8 16 40 4 70 6 C104 8 118 30 106 52 C94 72 50 76 28 64 C10 54 12 30 34 18 C60 6 96 14 104 34', // 0 0 120 80
  bulb: 'M20 4 C9 4 5 16 11 24 C14 28 15 30 15 34 L25 34 C25 30 26 28 29 24 C35 16 31 4 20 4 M16 39 L24 39 M17 44 L23 44 M3 8 L-2 5 M37 8 L42 5 M0 22 L-6 22 M40 22 L46 22', // 0 0 40 48
  speed: 'M5 2 L5 14 M15 0 L15 18 M25 2 L25 14', // 0 0 30 20
  arrowToHero: 'M3 6 C8 28 24 34 36 28 M29 27 L36 28 L32 21', // 0 0 40 40
  arrowToType: 'M34 30 C28 10 14 4 4 10 M4 10 L11 9 M4 10 L7 17', // 0 0 40 40
  arrowToCode: 'M36 8 C26 6 14 14 6 30 M6 30 L7 22 M6 30 L13 27', // 0 0 40 40
  underline: 'M3 9 C30 3 55 12 85 7 C115 2 150 12 197 6', // 0 0 200 14
  zap: 'M24 2 L10 22 L20 22 L14 38 L32 16 L21 16 Z', // 0 0 40 40
  rays: 'M20 4 L20 12 M20 28 L20 36 M4 20 L12 20 M28 20 L36 20 M9 9 L14 14 M26 26 L31 31 M31 9 L26 14 M14 26 L9 31', // 0 0 40 40
  heart: 'M20 34 C4 22 4 8 14 8 C18 8 20 11 20 14 C20 11 22 8 26 8 C36 8 36 22 20 34 Z', // 0 0 40 40
  flame: 'M20 36 C8 34 6 22 14 14 C14 20 18 20 18 14 C18 8 22 6 24 2 C28 10 34 16 32 26 C31 32 26 36 20 36', // 0 0 40 40
  hopArrow: 'M4 34 C10 6 30 6 36 30 M30 26 L36 31 L38 22', // 0 0 40 40
  dashes: 'M2 8 H26 M8 20 H34 M2 32 H22', // 0 0 40 40
} as const

type DoodleProps = {
  d: string
  /** SVG viewBox, defaults to 0 0 40 40 */
  vb?: string
  style: CSSProperties
  /** parallax depth (the slab reads data-d on pointer move) */
  depth?: number
  /** "ink" uses the slab's text colour, default uses its accent colour */
  tone?: 'ac' | 'ink'
  /** gentle rocking loop */
  wiggle?: boolean
  /** stretch to fill its box instead of keeping the aspect ratio */
  stretch?: boolean
  className?: string
}

/** A line doodle. The slab draws it on (stroke-dashoffset) whenever the slab opens. */
export function Doodle({ d, vb = '0 0 40 40', style, depth, tone = 'ac', wiggle, stretch, className }: DoodleProps) {
  const cls = ['wi-dd', tone === 'ink' && 'wi-dd--ink', wiggle && 'wi-dd-wig', className].filter(Boolean).join(' ')
  return (
    <svg
      className={cls}
      data-d={depth}
      style={style}
      viewBox={vb}
      preserveAspectRatio={stretch ? 'none' : undefined}
      aria-hidden="true"
      focusable="false"
    >
      <path pathLength={100} d={d} />
    </svg>
  )
}

/** Handwritten margin note. Fades in after the doodles start drawing. */
export function Note({ children, style, depth, className }: { children: ReactNode; style: CSSProperties; depth?: number; className?: string }) {
  return (
    <span className={['wi-dd-note', className].filter(Boolean).join(' ')} data-d={depth} style={style}>
      {children}
    </span>
  )
}