import type { Frame } from './script'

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

/** Static drawing for the identity scene. Everything that moves is tagged data-r and painted per frame. */
export function IdentityView({ initial }: { initial: Frame }) {
  const f = initial
  return (
    <svg className="wi-d-svg" viewBox="0 0 56 40" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="wi-id-grid">
          <rect data-r="gridClip" x="6" y="8" width={f.gridClip} height="18" />
        </clipPath>
        <clipPath id="wi-id-mark">
          <rect data-r="markClip" x="8" y="10" width={f.markClip} height="12" />
        </clipPath>
      </defs>

      <rect width="56" height="40" fill={C.cream} />

      {/* construction grid */}
      <g data-r="grid" clipPath="url(#wi-id-grid)" opacity={f.gridOpacity} stroke={C.ink} strokeWidth="0.12">
        {V.map((x) => (
          <line key={`v${x}`} x1={x} y1="8" x2={x} y2="26" />
        ))}
        {H.map((y) => (
          <line key={`h${y}`} x1="6" y1={y} x2="22" y2={y} />
        ))}
      </g>

      {/* guide circles */}
      <circle data-r="c1" cx="14" cy="16" r="8.5" fill="none" stroke={C.blue} strokeWidth="0.18" pathLength={100} strokeDasharray="100" strokeDashoffset={f.c1} opacity={f.guideOpacity} />
      <circle data-r="c2" cx="14" cy="16" r="10.5" fill="none" stroke={C.blue} strokeWidth="0.18" pathLength={100} strokeDasharray="100" strokeDashoffset={f.c2} opacity={f.guideOpacity} />

      {/* mark (ink square + cream DNA helix) */}
      <g data-r="mark" transform={`translate(${f.markDX} 0)`}>
        <g data-r="markClipG" clipPath="url(#wi-id-mark)">
          <rect x="8" y="10" width="12" height="12" rx="2" fill={C.ink} />
          <path d="M10.6 12.4 C15.2 14 15.2 18 10.6 19.6" fill="none" stroke={C.cream} strokeWidth="1.1" strokeLinecap="round" />
          <path d="M17.4 12.4 C12.8 14 12.8 18 17.4 19.6" fill="none" stroke={C.cream} strokeWidth="1.1" strokeLinecap="round" />
          <path d="M11 13.9 H17 M11 16 H17 M11 18.1 H17" fill="none" stroke={C.cream} strokeWidth="0.55" strokeLinecap="round" opacity="0.8" />
        </g>
      </g>

      {/* pen line + collapsed blue square */}
      <line data-r="pen" x1={f.pen.x1} y1={f.pen.y1} x2={f.pen.x2} y2={f.pen.y2} stroke={C.blue} strokeWidth="0.5" strokeLinecap="round" opacity={f.pen.opacity} />
      <rect data-r="penDot" x="19.2" y="15.2" width="1.6" height="1.6" fill={C.blue} opacity={f.penDot > 0.01 ? 1 : 0} transform={`translate(20 16) scale(${f.penDot}) translate(-20 -16)`} />

      {/* bezier handles */}
      <g data-r="handles" opacity={f.handles} stroke={C.blue} strokeWidth="0.22" fill={C.cream}>
        {[
          { x: 10.6, y: 12.4, ax: 8.4, ay: 10.6, bx: 12.4, by: 9.6 },
          { x: 14, y: 16, ax: 12, ay: 13.4, bx: 16, by: 18.6 },
          { x: 17.4, y: 19.6, ax: 15.4, ay: 18.4, bx: 19.4, by: 21.4 },
        ].map((h, i) => (
          <g key={i}>
            <line x1={h.x} y1={h.y} x2={h.ax} y2={h.ay} />
            <line x1={h.x} y1={h.y} x2={h.bx} y2={h.by} />
            <circle cx={h.ax} cy={h.ay} r="0.5" />
            <circle cx={h.bx} cy={h.by} r="0.5" />
            <rect x={h.x - 0.45} y={h.y - 0.45} width="0.9" height="0.9" />
          </g>
        ))}
      </g>

      {/* swatches: logo colours + two neutrals */}
      {[C.blue, C.ink, C.cream, C.amber, C.green].map((fill, i) => {
        const c = f.swatchCentres[i]
        return (
          <g key={i} data-r="swatch" transform={`translate(${c.x} ${c.y}) scale(${f.swatches[i].s})`} opacity={f.swatches[i].o}>
            <rect x="-1.3" y="-1.3" width="2.6" height="2.6" rx="0.3" fill={fill} stroke={fill === C.cream ? C.ink : 'none'} strokeWidth="0.15" />
          </g>
        )
      })}

      {/* wordmark */}
      <g data-r="word" opacity={f.word.opacity} transform={`translate(0 ${f.word.y})`}>
        <text x="24" y="16.2" fontSize="5" fontWeight="800" letterSpacing="-0.1" fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif">
          DNA
        </text>
        <text x="24.5" y="19.6" fontSize="1.7" fontWeight="700" letterSpacing="0.62" fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif">
          STUDIOS
        </text>
        <text x="24.2" y="22.4" fontSize="1.02" fontWeight="600" letterSpacing="0.28" fill={C.blue} fontFamily="Funnel Display, system-ui, sans-serif">
          IDENTITY SYSTEM
        </text>
      </g>

      {/* clear space bracket */}
      <rect data-r="clear" x="5.5" y="7.5" width="41" height="18" fill="none" stroke={C.blue} strokeWidth="0.3" strokeDasharray="1.1 1.1" opacity={f.clear} />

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
  )
}
