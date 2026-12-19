import type { Frame } from './script'

const C = {
  ink: '#2a1620',
  blue: '#2a3ca8',
  cream: '#fffaf0',
  amber: '#f2c94c',
  green: '#1f5d3a',
  pink: '#d9958e',
}

/** Static drawing for the social scene (40x40 artboard). */
export function SocialView({ initial }: { initial: Frame }) {
  const f = initial
  const mainT = `translate(${f.main.tx} ${f.main.ty}) scale(${f.main.s})`
  return (
    <svg className="wi-d-svg" viewBox="0 0 40 40" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="wi-so-bg">
          <rect data-r="bgClip" x="4" y="4" width={f.bgW} height="32" />
        </clipPath>
        <clipPath id="wi-so-m0">
          <rect x="6" y="21" width="30" height="6.6" />
        </clipPath>
        <clipPath id="wi-so-m1">
          <rect x="6" y="26.4" width="30" height="6.6" />
        </clipPath>
        <pattern id="wi-so-dots" width="2" height="2" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.42" fill={C.cream} />
        </pattern>
      </defs>

      <rect width="40" height="40" fill={C.cream} />

      <ellipse data-r="shadow" cx="20" cy="37" rx={f.shadow.rx} ry="1.3" fill={C.ink} opacity={f.shadow.opacity} />

      {/* the square post */}
      <g data-r="main" transform={mainT}>
        <g clipPath="url(#wi-so-bg)">
          <rect x="4" y="4" width="32" height="32" fill={C.blue} />
        </g>
        <rect data-r="dots" x="11" y="5" width="18" height="16" fill="url(#wi-so-dots)" opacity={f.dots} />

        {/* abstract cut-out landscape (not a person) */}
        <g data-r="photo" transform={`translate(20 ${13 + f.photo.y}) rotate(${f.photo.rot}) scale(${f.photo.scale}) translate(-20 -13)`} opacity={f.photo.opacity}>
          <rect x="11" y="5" width="18" height="16" rx="1.4" fill={C.cream} />
          <rect x="11.6" y="5.6" width="16.8" height="14.8" rx="1" fill={C.pink} />
          <circle cx="23" cy="10.5" r="2.3" fill={C.amber} />
          <ellipse cx="16" cy="20" rx="8" ry="5" fill={C.green} />
          <ellipse cx="25" cy="21" rx="7" ry="4.2" fill={C.blue} />
          <path d="M16.4 21 Q16.4 17.2 20 17.2 Q23.6 17.2 23.6 21 Z" fill={C.ink} />
          <rect x="11.6" y="5.6" width="16.8" height="14.8" rx="1" fill="none" stroke={C.ink} strokeWidth="0.3" />
        </g>

        {/* masked headline */}
        <g clipPath="url(#wi-so-m0)">
          <text data-r="line0" x="7" y="27" fontSize="5.6" fontWeight="800" letterSpacing="-0.15" fill={C.cream} fontFamily="Funnel Display, system-ui, sans-serif" transform={`translate(0 ${f.lines[0].dy})`}>
            FRESH
          </text>
        </g>
        <g clipPath="url(#wi-so-m1)">
          <text data-r="line1" x="7" y="32.4" fontSize="5.6" fontWeight="800" letterSpacing="-0.15" fill={C.amber} fontFamily="Funnel Display, system-ui, sans-serif" transform={`translate(0 ${f.lines[1].dy})`}>
            DROP.
          </text>
        </g>

        {/* badge */}
        <g data-r="badge" transform={`translate(29 8) scale(${f.badge.scale})`} opacity={f.badge.opacity}>
          <circle r="3" fill={C.amber} stroke={C.ink} strokeWidth="0.3" />
          <text y="0.9" textAnchor="middle" fontSize="1.7" fontWeight="800" fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif">
            NEW
          </text>
        </g>
      </g>

      {/* story copy */}
      <g data-r="story" opacity={f.story.opacity} transform={`translate(${f.story.dx} ${f.story.dy})`}>
        <rect x="2" y="10" width="9" height="16" rx="0.8" fill={C.green} />
        <rect x="3" y="11" width="7" height="8" rx="0.6" fill={C.cream} />
        <circle cx="6" cy="14" r="1.5" fill={C.amber} />
        <path d="M3 19 L6 16 L9.4 19 Z" fill={C.blue} />
        <text x="3" y="22.4" fontSize="2.3" fontWeight="800" fill={C.cream} fontFamily="Funnel Display, system-ui, sans-serif">FRESH</text>
        <text x="3" y="24.9" fontSize="2.3" fontWeight="800" fill={C.amber} fontFamily="Funnel Display, system-ui, sans-serif">DROP.</text>
        <circle cx="9.2" cy="11.8" r="1.2" fill={C.amber} stroke={C.ink} strokeWidth="0.2" />
      </g>

      {/* banner copy */}
      <g data-r="banner" opacity={f.banner.opacity} transform={`translate(${f.banner.dx} ${f.banner.dy})`}>
        <rect x="28" y="14" width="9" height="5" rx="0.6" fill={C.blue} />
        <text x="29.2" y="16.7" fontSize="1.6" fontWeight="800" letterSpacing="-0.04" fill={C.cream} fontFamily="Funnel Display, system-ui, sans-serif">FRESH</text>
        <text x="29.2" y="18.5" fontSize="1.6" fontWeight="800" letterSpacing="-0.04" fill={C.amber} fontFamily="Funnel Display, system-ui, sans-serif">DROP.</text>
        <circle cx="35.7" cy="15.5" r="0.95" fill={C.amber} />
        <path d="M35.35 16.2 L35.7 14.95 L36.1 16.2 Z" fill={C.green} />
      </g>

      {/* selection handles */}
      <g data-r="sel" opacity={f.sel} fill={C.cream} stroke={C.blue} strokeWidth="0.3">
        {[
          [4, 4],
          [36, 4],
          [4, 36],
          [36, 36],
        ].map(([x, y], i) => (
          <rect key={i} x={x - 0.9} y={y - 0.9} width="1.8" height="1.8" />
        ))}
      </g>

      {/* size labels */}
      <g fill={C.ink} fontFamily="Funnel Display, system-ui, sans-serif" fontSize="1.35" fontWeight="600">
        <text data-r="label0" x="2" y="29.4" opacity={f.labels[0].opacity}>1080x1920</text>
        <text data-r="label1" x="13" y="29.4" opacity={f.labels[1].opacity}>1080x1080</text>
        <text data-r="label2" x="28" y="22.4" opacity={f.labels[2].opacity}>1500x500</text>
      </g>

      {/* cursor */}
      <g data-r="cursor" opacity={f.cursor.opacity} transform={`translate(${f.cursor.x} ${f.cursor.y}) scale(${f.cursor.press})`}>
        <path d="M0 0 L0 5 L1.35 3.75 L2.35 6 L3.3 5.55 L2.35 3.35 L3.95 3.15 Z" fill={C.ink} stroke={C.cream} strokeWidth="0.32" strokeLinejoin="round" />
        <text x="4.1" y="5.4" fontSize="1.5" fontWeight="700" fill={C.ink} stroke={C.cream} strokeWidth="0.55" paintOrder="stroke" fontFamily="Funnel Display, system-ui, sans-serif">
          You
        </text>
      </g>
    </svg>
  )
}
