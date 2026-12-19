import type { Frame } from './script'

const C = {
  ink: '#2a1620',
  blue: '#2a3ca8',
  cream: '#fffaf0',
  amber: '#f2c94c',
  green: '#1f5d3a',
  pink: '#d9958e',
}

const V = Array.from({ length: 13 }, (_, i) => 3 + i * 2)
const H = Array.from({ length: 16 }, (_, i) => 6 + i * 2)
const ROWS = [0, 1, 2]

/** Static drawing for the print scene (29x40 A4 portrait artboard). */
export function PrintView({ initial }: { initial: Frame }) {
  const f = initial
  const block = (i: number) => ({ opacity: f.blocks[i].o, transform: `translate(0 ${f.blocks[i].y})` })
  return (
    <svg className="wi-d-svg" viewBox="0 0 29 40" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="wi-pr-band">
          <rect data-r="bandClip" x="3" y="25.6" width={f.bandW} height="3.4" />
        </clipPath>
        <clipPath id="wi-pr-foot">
          <rect data-r="footClip" x="3" y="38" width={f.footerW} height="2" />
        </clipPath>
      </defs>

      <rect width="29" height="40" fill={C.cream} />

      {/* grid */}
      <g data-r="grid" opacity={f.gridOpacity}>
        {V.map((x) => (
          <line key={`v${x}`} x1={x} y1="4" x2={x} y2="36" stroke={C.pink} strokeWidth="0.08" opacity="0.5" />
        ))}
        {H.map((y) => (
          <line key={`h${y}`} x1="3" y1={y} x2="27" y2={y} stroke={C.blue} strokeWidth="0.06" opacity="0.45" />
        ))}
      </g>

      {/* title */}
      <g data-r="block0" {...block(0)}>
        <text x="3" y="10" fontSize="4.2" fontWeight="800" letterSpacing="-0.18" fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif">FORM</text>
        <text x="3" y="14.6" fontSize="4.2" fontWeight="800" letterSpacing="-0.18" fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif">&amp; FEEL</text>
      </g>

      {/* subtitle */}
      <g data-r="block1" {...block(1)}>
        <text x="3" y="17.4" fontSize="1.15" fontWeight="600" letterSpacing="0.08" fill={C.blue} fontFamily="Funnel Display, system-ui, sans-serif">A FIELD GUIDE TO TYPE AND GRID</text>
      </g>

      {/* two-column body bars */}
      <g data-r="block2" {...block(2)}>
        {[11, 11, 8.5, 11].map((w, i) => (
          <rect key={i} x="3" y={19.8 + i * 1.6} width={w} height="0.55" rx="0.2" fill={C.ink} opacity="0.5" />
        ))}
      </g>
      <g data-r="block3" {...block(3)}>
        {[11, 9.5, 11, 7.5].map((w, i) => (
          <rect key={i} x="16" y={19.8 + i * 1.6} width={w} height="0.55" rx="0.2" fill={C.ink} opacity="0.5" />
        ))}
      </g>

      {/* table */}
      <g data-r="block4" {...block(4)}>
        {[30.4, 31.7, 33, 34.3].map((y) => (
          <line key={y} x1="3" y1={y} x2="27" y2={y} stroke={C.ink} strokeWidth="0.08" opacity="0.55" />
        ))}
        {ROWS.map((r) => (
          <g key={r}>
            <text x="3" y={31.2 + r * 1.3} fontSize="0.78" fontWeight="600" fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif">
              {`0${r + 1} — EDITION`}
            </text>
            <text x="27" y={31.2 + r * 1.3} fontSize="0.78" fontWeight="600" textAnchor="end" fill={C.blue} fontFamily="Funnel Display, system-ui, sans-serif">
              {`${12 + r * 4}`}
            </text>
          </g>
        ))}
      </g>

      {/* colour band + pull quote */}
      <g clipPath="url(#wi-pr-band)">
        <rect x="3" y="25.6" width="24" height="3.4" fill={C.blue} />
      </g>
      <g data-r="quote" opacity={f.quote.o}>
        <text x="4" y="28.2" fontSize="1.35" fontStyle="italic" fontWeight="600" fill={C.cream} fontFamily="Funnel Display, system-ui, sans-serif">Good design is felt before it is read.</text>
      </g>

      {/* type-scale annotations */}
      <g data-r="anno" opacity={f.anno.o} stroke={C.blue} strokeWidth="0.09" fill={C.blue} fontFamily="Funnel Display, system-ui, sans-serif" fontSize="0.8" fontWeight="700">
        <line x1="17.4" y1="9.2" x2="20.6" y2="9.2" />
        <text x="21" y="9.45">H1 / 42pt</text>
        <line x1="17.4" y1="13.05" x2="20.6" y2="13.05" />
        <text x="21" y="13.3">H2 / 18pt</text>
        <line x1="17.4" y1="18.65" x2="20.6" y2="18.65" />
        <text x="21" y="18.9">BODY / 10pt</text>
      </g>

      {/* footer types in */}
      <g clipPath="url(#wi-pr-foot)">
        <line x1="3" y1="38.2" x2="27" y2="38.2" stroke={C.ink} strokeWidth="0.08" opacity="0.6" />
        <text x="3" y="39.4" fontSize="0.82" fontWeight="600" letterSpacing="0.06" fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif">
          DNA-STUDIOS / ISSUE 01 / 2026
        </text>
      </g>

      {/* crop + bleed marks */}
      <g data-r="crop" opacity={f.crop.o} stroke={C.ink} strokeWidth="0.16">
        <line x1="0.8" y1="2.4" x2="2.4" y2="2.4" />
        <line x1="2.4" y1="0.8" x2="2.4" y2="2.4" />
        <line x1="26.6" y1="2.4" x2="28.2" y2="2.4" />
        <line x1="26.6" y1="0.8" x2="26.6" y2="2.4" />
        <line x1="0.8" y1="37.6" x2="2.4" y2="37.6" />
        <line x1="2.4" y1="37.6" x2="2.4" y2="39.2" />
        <line x1="26.6" y1="37.6" x2="28.2" y2="37.6" />
        <line x1="26.6" y1="37.6" x2="26.6" y2="39.2" />
      </g>

      {/* export chip */}
      <g data-r="chip" transform={`translate(20.75 36.5) scale(${f.chip.scale}) translate(-20.75 -36.5)`}>
        <rect x="15.5" y="35.2" width="10.5" height="2.6" rx="1.3" fill={C.cream} stroke={C.blue} strokeWidth="0.22" />
        <text x="16.9" y="36.95" fontSize="0.9" fontWeight="700" fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif">Export PDF</text>
        <g data-r="check" opacity={f.check.o}>
          <circle cx="24.6" cy="36.5" r="0.85" fill={C.green} />
          <path d="M24.2 36.5 L24.5 36.8 L25.1 36.1" fill="none" stroke={C.cream} strokeWidth="0.18" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* cursor */}
      <g data-r="cursor" opacity={f.cursor.opacity} transform={`translate(${f.cursor.x} ${f.cursor.y}) scale(${f.cursor.press})`}>
        <path d="M0 0 L0 4.4 L1.2 3.3 L2.1 5.3 L2.95 4.9 L2.1 2.95 L3.5 2.8 Z" fill={C.ink} stroke={C.cream} strokeWidth="0.28" strokeLinejoin="round" />
        <text x="3.6" y="4.8" fontSize="1.3" fontWeight="700" fill={C.ink} stroke={C.cream} strokeWidth="0.5" paintOrder="stroke" fontFamily="Funnel Display, system-ui, sans-serif">
          You
        </text>
      </g>
    </svg>
  )
}
