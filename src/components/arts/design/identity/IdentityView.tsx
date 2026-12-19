import type { RefObject } from 'react'
import type { Frame } from './script'
import { BrandLockup, type BrandLockupHandle } from './BrandLockup'

const C = {
  ink: '#2a1620',
  blue: '#2a3ca8',
  cream: '#fffaf0',
  amber: '#f2c94c',
  green: '#1f5d3a',
  pink: '#d9958e',
}

const V = Array.from({ length: 9 }, (_, i) => 6 + i * 2)
const H = Array.from({ length: 10 }, (_, i) => 8 + i * 2)

/**
 * Static drawing for the identity scene, split in two SVG layers around the HTML lockup:
 * base = paper, grid, guides, swatches, clear-space bracket; overlay = cursor + file tag.
 * Everything that moves is tagged data-r and painted per frame.
 */
export function IdentityView({ initial, lockRef }: { initial: Frame; lockRef: RefObject<BrandLockupHandle | null> }) {
  const f = initial
  return (
    <>
      <svg className="wi-d-svg wi-id-base" viewBox="0 0 56 40" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="wi-id-grid">
            <rect data-r="gridClip" x="6" y="8" width={f.gridClip} height="18" />
          </clipPath>
        </defs>

        <rect width="56" height="40" fill={C.cream} />

        {/* construction grid behind the mark */}
        <g data-r="grid" clipPath="url(#wi-id-grid)" opacity={f.gridOpacity} stroke={C.ink} strokeWidth="0.12">
          {V.map((x) => (
            <line key={`v${x}`} x1={x} y1="8" x2={x} y2="26" />
          ))}
          {H.map((y) => (
            <line key={`h${y}`} x1="6" y1={y} x2="22" y2={y} />
          ))}
        </g>

        {/* guide circles around the mark */}
        <circle data-r="c1" cx="12.5" cy="14" r="9.6" fill="none" stroke={C.blue} strokeWidth="0.18" pathLength={100} strokeDasharray="100" strokeDashoffset={f.c1} opacity={f.guideOpacity} />
        <circle data-r="c2" cx="12.5" cy="14" r="11.6" fill="none" stroke={C.blue} strokeWidth="0.18" pathLength={100} strokeDasharray="100" strokeDashoffset={f.c2} opacity={f.guideOpacity} />

        {/* swatches: logo colours + two neutrals */}
        {[C.blue, C.ink, C.cream, C.amber, C.green].map((fill, i) => {
          const c = f.swatchCentres[i]
          return (
            <g key={i} data-r="swatch" transform={`translate(${c.x} ${c.y}) scale(${f.swatches[i].s})`} opacity={f.swatches[i].o}>
              <rect x="-1.3" y="-1.3" width="2.6" height="2.6" rx="0.3" fill={fill} stroke={fill === C.cream ? C.ink : 'none'} strokeWidth="0.15" />
            </g>
          )
        })}

        {/* clear space bracket */}
        <rect data-r="clear" x="2.4" y="8" width="51.2" height="12" fill="none" stroke={C.blue} strokeWidth="0.3" strokeDasharray="1.1 1.1" opacity={f.clear} />
      </svg>

      {/* the real DNA-Studios lockup (mark, divider, animated wordmark) */}
      <BrandLockup lockRef={lockRef} />

      <svg className="wi-d-svg wi-id-over" viewBox="0 0 56 40" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
        {/* cursor */}
        <g data-r="cursor" opacity={f.cursor.opacity} transform={`translate(${f.cursor.x} ${f.cursor.y}) scale(${f.cursor.press})`}>
          <path d="M0 0 L0 5 L1.35 3.75 L2.35 6 L3.3 5.55 L2.35 3.35 L3.95 3.15 Z" fill={C.ink} stroke={C.cream} strokeWidth="0.32" strokeLinejoin="round" />
          <text x="4.1" y="5.4" fontSize="1.5" fontWeight="700" fill={C.ink} stroke={C.cream} strokeWidth="0.55" paintOrder="stroke" fontFamily="Funnel Display, system-ui, sans-serif">
            You
          </text>
        </g>

        {/* file tag */}
        <g data-r="file" opacity={f.file.opacity} transform={`translate(0 ${f.file.y})`}>
          <rect x="40" y="31" width="12.4" height="4.2" rx="1" fill={C.cream} stroke={C.blue} strokeWidth="0.25" />
          <circle cx="42" cy="33.1" r="0.7" fill={C.blue} />
          <text x="43.4" y="33.7" fontSize="1.45" fontWeight="600" fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif">
            Logo.svg
          </text>
        </g>
      </svg>
    </>
  )
}
